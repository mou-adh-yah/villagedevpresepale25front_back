import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
import { test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { createApp } from '../src/app.js';
import { createSupabase } from '../src/supabase.js';

const migration = await readFile(
  new URL('../supabase/migrations/20261201000100_create_experiences.sql', import.meta.url), 'utf8',
);

// Simule la passerelle Supabase, mais exécute les lectures et écritures dans PostgreSQL.
function supabaseGateway(db) {
  return async (url, { method = 'GET', headers, body }) => {
    if (url.pathname === '/auth/v1/user') {
      assert.equal(headers.apikey, 'sb_publishable_test');
      const token = headers.Authorization.split(' ')[1];
      if (token === 'expire') return Response.json({}, { status: 403 });
      return Response.json({
        id: 'compte-test', app_metadata: { moderator: token === 'equipe' },
        user_metadata: { moderator: true },
      });
    }
    assert.equal(url.pathname, '/rest/v1/experiences');
    assert.equal(headers.apikey, 'sb_secret_test');
    assert.equal(headers.Authorization, undefined);
    const select = url.searchParams.get('select');
    assert.match(select, /^[a-z_,]+$/);
    const status = url.searchParams.get('status')?.slice(3);
    const id = url.searchParams.get('id')?.slice(3);
    let result;
    if (method === 'POST') {
      const item = JSON.parse(body);
      assert.deepEqual(Object.keys(item).sort(), ['body', 'school_name', 'theme']);
      assert.equal(headers.Prefer, 'return=representation');
      result = await db.query(
        `insert into experiences (school_name, theme, body) values ($1, $2, $3) returning ${select}`,
        [item.school_name, item.theme, item.body],
      );
    } else if (method === 'PATCH') {
      const item = JSON.parse(body);
      assert.equal(headers.Prefer, 'return=representation');
      result = await db.query(
        `update experiences set status = $1, reviewed_at = $2 where id = $3 and status = $4 returning ${select}`,
        [item.status, item.reviewed_at, id, status],
      );
    } else if (id) {
      result = await db.query(`select ${select} from experiences where id = $1`, [id]);
    } else {
      assert.equal(url.searchParams.get('order'), 'created_at.desc,id.desc');
      result = await db.query(
        `select ${select} from experiences where status = $1 order by created_at desc, id desc limit 1 offset $2`,
        [status, url.searchParams.get('offset')],
      );
    }
    return Response.json(result.rows);
  };
}

test('migration PostgreSQL, parcours HTTP et double modération', async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
  await db.exec(migration);

  for (const role of ['anon', 'authenticated']) {
    await db.exec(`set role ${role}`);
    await assert.rejects(db.query('select * from experiences'), { code: '42501' });
  }
  await db.exec('set role service_role');
  await assert.rejects(db.query(
    "insert into experiences (school_name, theme, body, status) values ('Collège', 'reuse', repeat('a', 20), 'approved')",
  ), { code: '42501' });
  for (const values of [
    ['É', 'reuse', 'a'.repeat(20)],
    ['\u00a0Collège', 'reuse', 'a'.repeat(20)],
    ['Collège', 'invalid', 'a'.repeat(20)],
    ['Collège', 'data', 'a'.repeat(19)],
  ]) {
    await assert.rejects(db.query(
      'insert into experiences (school_name, theme, body) values ($1, $2, $3)', values,
    ), { code: '23514' });
  }

  const origin = 'http://localhost:5173';
  const server = createApp({
    frontendOrigin: origin,
    supabase: createSupabase({
      url: 'https://test.supabase.co', publishableKey: 'sb_publishable_test', secretKey: 'sb_secret_test',
      fetchImpl: supabaseGateway(db),
    }),
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve())));

  const publicPath = '/api/experiences';
  const adminPath = '/api/admin/experiences';
  async function call(path, { method = 'GET', token, body, headers = {} } = {}) {
    const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`, {
      method,
      headers: {
        ...headers,
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
    });
    return { status: response.status, headers: response.headers, body: response.status === 204 ? null : await response.json() };
  }

  const preflight = await call(adminPath, { method: 'OPTIONS', headers: { Origin: origin } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
  assert.equal((await call(publicPath, { headers: { Origin: 'https://autre.test' } })).headers.get('Access-Control-Allow-Origin'), null);

  const post = (body) => call(publicPath, { method: 'POST', body });
  const patch = (id, status, token = 'equipe') => call(`${adminPath}/${id}`, {
    method: 'PATCH', body: { status }, token,
  });
  const invalid = await post({ schoolName: 1, body: 'court', theme: 'other' });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.body.error.code, 'VALIDATION_ERROR');
  assert.deepEqual(Object.keys(invalid.body.error.fields).sort(), ['body', 'schoolName', 'theme']);
  assert.equal((await post('x'.repeat(25 * 1024))).status, 400);
  assert.equal((await call(adminPath)).status, 401);
  assert.equal((await call(adminPath, { token: 'expire' })).body.error.code, 'UNAUTHENTICATED');
  assert.equal((await call(adminPath, { token: 'visiteur' })).status, 403);

  const payload = {
    schoolName: '\u00a0 Collège Carbonari ', theme: 'reuse',
    body: '  Nous avons remis en service douze ordinateurs.  ', status: 'approved',
  };
  const created = await post(payload);
  assert.equal(created.status, 201);
  assert.equal(created.body.status, 'pending');
  const { id } = created.body;
  await assert.rejects(db.query(
    "update experiences set status = 'approved' where id = $1", [id],
  ), { code: '23514' });
  const second = await post({ ...payload, schoolName: 'Collège Liberté' });
  const third = await post({ ...payload, schoolName: 'Collège Horizon' });
  assert.equal(second.status, 201);
  assert.equal(third.status, 201);
  assert.equal((await post(payload)).status, 429);
  assert.deepEqual((await call(publicPath)).body, { items: [] });
  const pending = await call(adminPath, { token: 'equipe' });
  assert.equal(pending.status, 200);
  assert.equal(pending.body.items.length, 3);
  const first = pending.body.items.find((item) => item.id === id);
  assert.equal(first.schoolName, 'Collège Carbonari');
  assert.equal(first.body, payload.body.trim());
  assert.equal(first.status, 'pending');
  assert.equal(first.reviewedAt, null);
  assert.match(first.createdAt, /^\d{4}-\d\d-\d\dT.*Z$/);

  assert.equal((await patch(id, 'approved', 'expire')).status, 401);
  assert.equal((await patch(id, 'pending')).status, 400);
  assert.equal((await patch('invalide', 'approved')).status, 400);
  assert.equal((await patch('00000000-0000-0000-0000-000000000000', 'approved')).status, 404);
  const pair = await Promise.all([patch(id, 'approved'), patch(id, 'approved')]);
  assert.deepEqual(pair.map((entry) => entry.status).sort(), [200, 409]);
  assert.equal(pair.find((entry) => entry.status === 409).body.error.code, 'ALREADY_REVIEWED');
  assert.match(pair.find((entry) => entry.status === 200).body.reviewedAt, /Z$/);
  assert.equal((await patch(second.body.id, 'rejected')).status, 200);
  assert.equal((await patch(third.body.id, 'approved')).status, 200);
  const visible = (await call(publicPath)).body.items;
  assert.deepEqual(visible.map((item) => item.id), [third.body.id, id]);
  const { status, reviewedAt, ...publicItem } = first;
  assert.deepEqual(visible[1], publicItem);
  assert.deepEqual((await call(adminPath, { token: 'equipe' })).body, { items: [] });
});

test('les données versionnées reproduisent le choix Linux et suivent le contrat', async () => {
  const { simulation, scenarios } = JSON.parse(await readFile(
    new URL('../data/scenarios.v1.json', import.meta.url), 'utf8',
  ));
  const { cards } = JSON.parse(await readFile(new URL('../data/fiches-nird.v1.json', import.meta.url), 'utf8'));
  assert.deepEqual(scenarios.map(({ title }) => title), ['Matériel', 'Licences', 'Plateforme']);
  assert.deepEqual(cards.map(({ theme }) => theme), ['reuse', 'open_source', 'data']);
  assert.deepEqual(
    Object.values(scenarios[0].choices[1].deltas).map((delta) => simulation.initial + delta),
    [65, 45, 60, 55],
  );
  const ids = scenarios.flatMap(({ id, choices }) => {
    assert.equal(choices.length, 3);
    for (const choice of choices) {
      assert.deepEqual(Object.keys(choice.deltas), ['autonomy', 'budget', 'ecology', 'inclusion']);
      assert.ok(choice.explanation && choice.nextAction);
    }
    return [id, ...choices.map((choice) => choice.id)];
  });
  assert.ok(ids.every((id) => id.endsWith('-v1')));
  assert.equal(new Set(ids).size, ids.length);
});
