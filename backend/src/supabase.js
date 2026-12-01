export function createSupabase({ url, publishableKey, secretKey, fetchImpl = fetch }) {
  async function request(path, { headers, ...options }) {
    const response = await fetchImpl(new URL(path, url), {
      ...options,
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    return response;
  }

  async function table(query, { method = 'GET', body } = {}) {
    const headers = { apikey: secretKey };
    // Les anciennes clés service_role sont des JWT.
    if (!secretKey.startsWith('sb_secret_')) headers.Authorization = `Bearer ${secretKey}`;
    if (body) {
      headers['Content-Type'] = 'application/json';
      headers.Prefer = 'return=representation';
    }
    const response = await request(`/rest/v1/experiences?${new URLSearchParams(query)}`, {
      method,
      headers,
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error(`Data API HTTP ${response.status}`);
    return response.json();
  }

  return {
    async getUser(token) {
      const response = await request('/auth/v1/user', {
        headers: { apikey: publishableKey, Authorization: `Bearer ${token}` },
      });
      if ([401, 403].includes(response.status)) return null;
      if (!response.ok) throw new Error(`Auth HTTP ${response.status}`);
      return response.json();
    },
    async list(status) {
      const publicFields = 'id,school_name,theme,body,created_at';
      const select = status === 'pending' ? `${publicFields},status,reviewed_at` : publicFields;
      const items = [];
      for (;;) {
        const page = await table({
          select, status: `eq.${status}`, order: 'created_at.desc,id.desc',
          offset: items.length, limit: 250,
        });
        if (!page.length) return items;
        items.push(...page);
      }
    },
    async submit(experience) {
      const [item] = await table({ select: 'id,status' }, { method: 'POST', body: experience });
      return item;
    },
    async moderate(id, status) {
      const [updated] = await table({
        select: 'id,status,reviewed_at', id: `eq.${id}`, status: 'eq.pending',
      }, { method: 'PATCH', body: { status, reviewed_at: new Date().toISOString() } });
      if (updated) return { item: updated };
      const [existing] = await table({ select: 'id', id: `eq.${id}` });
      return { exists: Boolean(existing) };
    },
  };
}
