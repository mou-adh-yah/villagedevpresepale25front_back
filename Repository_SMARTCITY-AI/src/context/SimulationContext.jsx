import { createContext, useContext, useMemo, useState } from 'react';
import { SIMULATION_SCENARIOS } from '../data/simulationData.js';
import {
  INITIAL_SCORES,
  computeSimulationScores,
} from '../utils/simulationEngine.js';

const SimulationContext = createContext(null);

export function SimulationProvider({ children }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  // Choix sélectionné en cours (avant clic sur "Voir les conséquences")
  const [pendingChoiceId, setPendingChoiceId] = useState(null);
  // Choix confirmés par scenarioId (chacun appliqué une seule fois)
  const [confirmedSelections, setConfirmedSelections] = useState({});
  // Indique si le panneau des conséquences est ouvert pour l'étape courante
  const [revealedScenarioIds, setRevealedScenarioIds] = useState({});
  // Garde en mémoire les derniers deltas appliqués pour l'animation textuelle des jauges
  const [lastAppliedDeltas, setLastAppliedDeltas] = useState(null);
  const [launchCount, setLaunchCount] = useState(0);

  const scores = useMemo(
    () => computeSimulationScores(confirmedSelections),
    [confirmedSelections]
  );

  const isCompleted = SIMULATION_SCENARIOS.every(
    (scenario) => Boolean(confirmedSelections[scenario.id])
  );

  const isWorkshopLit =
    pendingChoiceId === 'test_linux' ||
    confirmedSelections.hardware === 'test_linux';

  function startSimulation() {
    setLaunchCount((prev) => prev + 1);
  }

  function selectChoice(scenarioId, choiceId) {
    // Si l'étape est déjà confirmée, on ne modifie pas un choix déjà appliqué
    if (confirmedSelections[scenarioId]) return;
    setPendingChoiceId(choiceId);
  }

  function confirmCurrentChoice() {
    const scenario = SIMULATION_SCENARIOS[currentStepIndex];
    if (!scenario) return null;

    if (confirmedSelections[scenario.id]) {
      setRevealedScenarioIds((prev) => ({ ...prev, [scenario.id]: true }));
      return confirmedSelections[scenario.id];
    }

    if (!pendingChoiceId) return null;
    const chosen = scenario.choices.find((c) => c.id === pendingChoiceId);
    if (!chosen) return null;

    setConfirmedSelections((prev) => ({
      ...prev,
      [scenario.id]: chosen.id,
    }));
    setRevealedScenarioIds((prev) => ({
      ...prev,
      [scenario.id]: true,
    }));
    setLastAppliedDeltas(chosen.deltas);
    return chosen.id;
  }

  function goToNextStep() {
    if (currentStepIndex < SIMULATION_SCENARIOS.length - 1) {
      const nextIndex = currentStepIndex + 1;
      const nextScenario = SIMULATION_SCENARIOS[nextIndex];
      setCurrentStepIndex(nextIndex);
      setPendingChoiceId(confirmedSelections[nextScenario.id] ?? null);
      setLastAppliedDeltas(null);
    }
  }

  function goToStep(index) {
    if (index < 0 || index >= SIMULATION_SCENARIOS.length) return;
    const targetScenario = SIMULATION_SCENARIOS[index];
    setCurrentStepIndex(index);
    setPendingChoiceId(confirmedSelections[targetScenario.id] ?? null);
    setLastAppliedDeltas(null);
  }

  function resetSimulation() {
    setCurrentStepIndex(0);
    setPendingChoiceId(null);
    setConfirmedSelections({});
    setRevealedScenarioIds({});
    setLastAppliedDeltas(null);
    setLaunchCount((prev) => prev + 1);
  }

  const value = {
    currentStepIndex,
    pendingChoiceId,
    confirmedSelections,
    revealedScenarioIds,
    lastAppliedDeltas,
    launchCount,
    scores: Object.keys(confirmedSelections).length === 0 ? INITIAL_SCORES : scores,
    isCompleted,
    isWorkshopLit,
    startSimulation,
    selectChoice,
    confirmCurrentChoice,
    goToNextStep,
    goToStep,
    resetSimulation,
  };

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const ctx = useContext(SimulationContext);
  if (!ctx) {
    throw new Error('useSimulation doit être utilisé dans SimulationProvider.');
  }
  return ctx;
}
