import { SIMULATION_SCENARIOS } from '../data/simulationData.js';

export const INITIAL_SCORES = Object.freeze({
  autonomy: 50,
  budget: 50,
  ecology: 50,
  inclusion: 50,
});

export const GAUGE_ORDER = ['autonomy', 'budget', 'ecology', 'inclusion'];

export function clampScore(value) {
  return Math.max(0, Math.min(100, value));
}

export function applyChoiceDeltas(scores, deltas) {
  const next = { ...scores };
  for (const key of GAUGE_ORDER) {
    next[key] = clampScore((next[key] ?? 50) + (deltas?.[key] ?? 0));
  }
  return next;
}

/**
 * Calcule les scores de façon déterministe à partir des choix confirmés.
 * Un choix confirmé par scénario ne s'applique qu'une seule fois.
 */
export function computeSimulationScores(confirmedSelections = {}) {
  let current = { ...INITIAL_SCORES };
  for (const scenario of SIMULATION_SCENARIOS) {
    const choiceId = confirmedSelections[scenario.id];
    if (!choiceId) continue;
    const choice = scenario.choices.find((item) => item.id === choiceId);
    if (choice) {
      current = applyChoiceDeltas(current, choice.deltas);
    }
  }
  return current;
}

export function formatDelta(value) {
  if (value > 0) return `+${value}`;
  if (value < 0) return `${value}`;
  return '0';
}

export function getVillageProfile(scores) {
  const average = Math.round(
    (scores.autonomy + scores.budget + scores.ecology + scores.inclusion) / 4
  );

  if (scores.autonomy >= 75 && scores.ecology >= 60) {
    return {
      badge: 'Village Bastion NIRD',
      title: 'Votre lycée tient fièrement tête à Goliath !',
      summary:
        'Vos choix renforcent durablement l’indépendance numérique, préservent le matériel et gardent les équipes mobilisées.',
      average,
    };
  }

  if (scores.autonomy >= 60) {
    return {
      badge: 'Village en Transition',
      title: 'Le village s’organise et gagne en autonomie',
      summary:
        'Vous avez posé des bases solides vers un numérique responsable. Quelques ajustements consolideront la démarche.',
      average,
    };
  }

  return {
    badge: 'Village Sous Dépendance',
    title: 'Goliath garde encore une forte emprise sur le lycée',
    summary:
      'La continuité immédiate a été privilégiée, mais l’autonomie et le budget restent vulnérables. Les potions NIRD peuvent inverser la tendance !',
    average,
  };
}

export function getFirstRecommendedAction(confirmedSelections = {}) {
  for (const scenario of SIMULATION_SCENARIOS) {
    const choiceId = confirmedSelections[scenario.id];
    const choice = scenario.choices.find((item) => item.id === choiceId);
    if (choice?.nextAction) {
      return {
        scenarioTitle: scenario.stepLabel,
        action: choice.nextAction,
      };
    }
  }
  return {
    scenarioTitle: 'Première étape',
    action: 'Réunir un petit groupe (direction, référent numérique, enseignants et élèves) pour choisir un premier poste pilote sous Linux.',
  };
}
