import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import AppLayout from '../components/AppLayout.jsx';
import GaugesPanel from '../components/GaugesPanel.jsx';
import {
  ChoiceIllustration,
  VillageWorkshopScene,
} from '../components/VillageIllustrations.jsx';
import { useSimulation } from '../context/SimulationContext.jsx';
import { GAUGE_META, SIMULATION_SCENARIOS } from '../data/simulationData.js';
import { formatDelta } from '../utils/simulationEngine.js';

export default function SimulationPage() {
  const navigate = useNavigate();
  const {
    currentStepIndex,
    pendingChoiceId,
    confirmedSelections,
    revealedScenarioIds,
    lastAppliedDeltas,
    launchCount,
    scores,
    isWorkshopLit,
    selectChoice,
    confirmCurrentChoice,
    goToNextStep,
    goToStep,
    resetSimulation,
  } = useSimulation();

  const scenario = SIMULATION_SCENARIOS[currentStepIndex];
  const confirmedChoiceId = confirmedSelections[scenario.id];
  const activeChoiceId = confirmedChoiceId || pendingChoiceId;
  const isRevealed = Boolean(revealedScenarioIds[scenario.id] && confirmedChoiceId);
  const chosenOption = scenario.choices.find((c) => c.id === activeChoiceId);
  const isLastStep = currentStepIndex === SIMULATION_SCENARIOS.length - 1;

  function handleShowConsequences() {
    confirmCurrentChoice();
  }

  function handleContinue() {
    if (isLastStep) {
      navigate('/bilan');
    } else {
      goToNextStep();
    }
  }

  return (
    <AppLayout>
      <div key={launchCount} className="sim-launch-transition">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.85rem',
            marginBottom: '1rem',
          }}
        >
          <h1 className="page-header-pill">
            <span>
              {scenario.stepNumber}. {scenario.title}
            </span>
          </h1>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={resetSimulation}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Réinitialiser</span>
          </button>
        </div>

        {/* Barre de progression des 3 situations + bilan */}
        <nav className="stepper" aria-label="Progression de la simulation">
          {SIMULATION_SCENARIOS.map((item, idx) => {
            const done = Boolean(confirmedSelections[item.id]);
            const active = idx === currentStepIndex;
            return (
              <div
                key={item.id}
                className={`stepper-item ${active ? 'is-active' : ''} ${
                  done ? 'is-done' : ''
                }`}
              >
                <span className="stepper-dot" aria-hidden="true">
                  {done ? <Check size={15} /> : item.stepNumber}
                </span>
                <span>
                  {item.stepNumber}. {item.stepLabel}
                </span>
              </div>
            );
          })}
          <div className="stepper-item">
            <span className="stepper-dot" aria-hidden="true">
              4
            </span>
            <span>Bilan</span>
          </div>
        </nav>

        <div className="sim-grid">
          <section
            className="sim-stage-card"
            aria-labelledby="scenario-context-heading"
          >
            <h2
              id="scenario-context-heading"
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.22rem',
                color: 'var(--forest-950)',
              }}
            >
              Situation {scenario.stepNumber} sur {SIMULATION_SCENARIOS.length} —{' '}
              {scenario.stepLabel}
            </h2>
            <p style={{ margin: '0.55rem 0 0', color: 'var(--slate-700)' }}>
              {scenario.context}
            </p>

            <div
              className="choices-grid"
              role="radiogroup"
              aria-label={`Options pour ${scenario.stepLabel}`}
            >
              {scenario.choices.map((choice) => {
                const isSelected = activeChoiceId === choice.id;
                const isLocked = Boolean(confirmedChoiceId);

                return (
                  <button
                    key={choice.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isLocked && !isSelected}
                    onClick={() => selectChoice(scenario.id, choice.id)}
                    className={`choice-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <div className="choice-card-head">
                      <span className="choice-radio-indicator" aria-hidden="true">
                        {isSelected && <Check size={14} />}
                      </span>
                      <h3 className="choice-title">{choice.label}</h3>
                    </div>

                    <ChoiceIllustration iconType={choice.iconType} />

                    <p className="choice-summary">{choice.summary}</p>

                    <div className="choice-deltas-preview">
                      {GAUGE_META.map((gauge) => {
                        const val = choice.deltas[gauge.key];
                        const cls =
                          val > 0
                            ? 'delta-positive'
                            : val < 0
                            ? 'delta-negative'
                            : 'delta-neutral';
                        return (
                          <div key={gauge.key} className="delta-row">
                            <span>{gauge.label}</span>
                            <span className={cls}>{formatDelta(val)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>

            {isRevealed && chosenOption && (
              <section
                className="consequence-panel"
                aria-live="polite"
                aria-label="Conséquences de votre choix"
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: 'var(--forest-950)',
                  }}
                >
                  <CheckCircle2 size={20} color="#166534" aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '1.08rem' }}>
                    Conséquences : {chosenOption.label}
                  </h3>
                </div>

                {chosenOption.illuminatesWorkshop && (
                  <div
                    className="alert alert-success"
                    style={{ marginTop: '0.75rem' }}
                  >
                    <Sparkles size={18} aria-hidden="true" />
                    <span>
                      <strong>L’atelier du village s’illumine !</strong> Les
                      élèves et enseignants constatent qu’un poste ancien reprend vie
                      avec Linux.
                    </span>
                  </div>
                )}

                <div className="consequence-deltas-chips">
                  {GAUGE_META.map((gauge) => {
                    const val = chosenOption.deltas[gauge.key];
                    const cls =
                      val > 0
                        ? 'delta-positive'
                        : val < 0
                        ? 'delta-negative'
                        : 'delta-neutral';
                    return (
                      <span key={gauge.key} className="consequence-chip">
                        {gauge.label} :{' '}
                        <span className={cls}>{formatDelta(val)}</span>
                      </span>
                    );
                  })}
                </div>

                <p style={{ margin: '0 0 0.75rem', color: 'var(--slate-900)' }}>
                  {chosenOption.explanation}
                </p>

                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: '12px',
                    padding: '0.85rem 1rem',
                    border: '1px solid var(--border-soft)',
                    display: 'flex',
                    gap: '0.65rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <Lightbulb
                    size={19}
                    color="#d6550a"
                    style={{ flexShrink: 0, marginTop: '2px' }}
                    aria-hidden="true"
                  />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem' }}>
                      Action concrète recommandée
                    </strong>
                    <span style={{ fontSize: '0.92rem', color: 'var(--slate-700)' }}>
                      {chosenOption.nextAction}
                    </span>
                  </div>
                </div>
              </section>
            )}

            <div className="sim-actions-bar">
              <div>
                {currentStepIndex > 0 && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => goToStep(currentStepIndex - 1)}
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                    <span>Étape précédente</span>
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {!isRevealed ? (
                  <button
                    type="button"
                    className="btn btn-terracotta"
                    disabled={!pendingChoiceId}
                    onClick={handleShowConsequences}
                  >
                    <span>Voir les conséquences</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-terracotta"
                    onClick={handleContinue}
                  >
                    <span>
                      {isLastStep ? 'Voir le bilan du village' : 'Situation suivante'}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </section>

          <aside className="sim-sidebar-stack" aria-label="Indicateurs et atelier">
            <GaugesPanel
              scores={scores}
              lastDeltas={isRevealed ? lastAppliedDeltas : null}
            />
            <VillageWorkshopScene isLit={isWorkshopLit} />
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}
