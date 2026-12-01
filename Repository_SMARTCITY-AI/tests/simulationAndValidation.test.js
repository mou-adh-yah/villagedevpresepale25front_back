import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_SCORES,
  applyChoiceDeltas,
  clampScore,
  computeSimulationScores,
} from '../src/utils/simulationEngine.js';
import { validateExperienceInput } from '../src/utils/validation.js';

test('les jauges démarrent à 50 et restent bornées entre 0 et 100', () => {
  assert.deepEqual(INITIAL_SCORES, {
    autonomy: 50,
    budget: 50,
    ecology: 50,
    inclusion: 50,
  });
  assert.equal(clampScore(-12), 0);
  assert.equal(clampScore(130), 100);
  const clamped = applyChoiceDeltas(
    { autonomy: 95, budget: 10, ecology: 0, inclusion: 50 },
    { autonomy: 15, budget: -25, ecology: -15, inclusion: 10 }
  );
  assert.deepEqual(clamped, {
    autonomy: 100,
    budget: 0,
    ecology: 0,
    inclusion: 60,
  });
});

test('recette commune : tester Linux sur un appareil donne 65 / 45 / 60 / 55', () => {
  const afterLinux = computeSimulationScores({ hardware: 'test_linux' });
  assert.deepEqual(afterLinux, {
    autonomy: 65,
    budget: 45,
    ecology: 60,
    inclusion: 55,
  });
});

test('parcours complet avec choix multiples et réinitialisation', () => {
  const finalScores = computeSimulationScores({
    hardware: 'test_linux',
    licenses: 'test_libre',
    platform: 'test_interoperable',
  });
  // 50 + (15, -5, 10, 5) + (15, 10, 0, 5) + (15, -5, 0, 5) = 95 / 50 / 60 / 65
  assert.deepEqual(finalScores, {
    autonomy: 95,
    budget: 50,
    ecology: 60,
    inclusion: 65,
  });

  const resetScores = computeSimulationScores({});
  assert.deepEqual(resetScores, INITIAL_SCORES);
});

test('validation du formulaire expérience après trim', () => {
  const invalid = validateExperienceInput({
    schoolName: ' A ',
    theme: 'invalid',
    body: '   Trop court   ',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.fields.schoolName);
  assert.ok(invalid.fields.theme);
  assert.ok(invalid.fields.body);

  const valid = validateExperienceInput({
    schoolName: '  Lycée Jean-Jaurès  ',
    theme: 'reuse',
    body: '  Nous avons reconditionné 15 ordinateurs avec les élèves.  ',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.values.schoolName, 'Lycée Jean-Jaurès');
});
