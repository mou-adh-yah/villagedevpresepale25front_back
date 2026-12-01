import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  MessageSquareHeart,
  Play,
  RotateCcw,
} from 'lucide-react';
import AppLayout from '../components/AppLayout.jsx';
import { useSimulation } from '../context/SimulationContext.jsx';
import { GAUGE_META, SIMULATION_SCENARIOS } from '../data/simulationData.js';
import {
  formatDelta,
  getFirstRecommendedAction,
  getVillageProfile,
} from '../utils/simulationEngine.js';

export default function BilanPage() {
  const navigate = useNavigate();
  const { confirmedSelections, scores, isCompleted, resetSimulation } =
    useSimulation();

  const profile = getVillageProfile(scores);
  const firstAction = getFirstRecommendedAction(confirmedSelections);

  function handleReplay() {
    resetSimulation();
    navigate('/simulation');
  }

  return (
    <AppLayout>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.85rem',
        }}
      >
        <h1 className="page-header-pill">
          <Award size={22} aria-hidden="true" />
          <span>Bilan du village</span>
        </h1>
        <button
          type="button"
          className="btn btn-terracotta"
          onClick={handleReplay}
        >
          <RotateCcw size={17} aria-hidden="true" />
          <span>Rejouer</span>
        </button>
      </div>

      {!isCompleted && (
        <div className="alert alert-info" style={{ marginTop: '1.1rem' }}>
          <Play size={19} aria-hidden="true" style={{ flexShrink: 0 }} />
          <div>
            <strong>Simulation en cours :</strong> vous n’avez pas encore validé
            les trois situations. Terminez le parcours pour obtenir votre bilan
            complet.{' '}
            <Link to="/simulation" style={{ fontWeight: 700 }}>
              Reprendre la simulation
            </Link>
          </div>
        </div>
      )}

      <section
        className="panel-card"
        style={{ marginTop: '1.2rem' }}
        aria-labelledby="bilan-profile-title"
      >
        <span className="badge badge-lime">{profile.badge}</span>
        <h2
          id="bilan-profile-title"
          style={{
            margin: '0.6rem 0 0.35rem',
            fontFamily: 'var(--font-display)',
            fontSize: '1.45rem',
            color: 'var(--forest-950)',
          }}
        >
          {profile.title}
        </h2>
        <p style={{ margin: 0, color: 'var(--slate-700)' }}>{profile.summary}</p>

        <div className="bilan-gauges-grid" aria-label="Valeurs finales des quatre indicateurs">
          {GAUGE_META.map((gauge) => {
            const value = scores[gauge.key] ?? 50;
            return (
              <div key={gauge.key} className="bilan-gauge-box">
                <div
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: 'var(--slate-700)',
                  }}
                >
                  {gauge.label}
                </div>
                <div className="bilan-score-value">{value} / 100</div>
                <div className="gauge-track" style={{ marginTop: '0.5rem' }}>
                  <div
                    className="gauge-fill"
                    style={{ width: `${value}%`, backgroundColor: gauge.color }}
                  />
                </div>
                <p
                  style={{
                    margin: '0.5rem 0 0',
                    fontSize: '0.82rem',
                    color: 'var(--slate-500)',
                  }}
                >
                  {gauge.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        className="panel-card"
        style={{ marginTop: '1.2rem' }}
        aria-labelledby="bilan-decisions-heading"
      >
        <h2
          id="bilan-decisions-heading"
          style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            color: 'var(--forest-950)',
          }}
        >
          Récapitulatif de vos décisions
        </h2>

        <div className="bilan-decisions-grid">
          {SIMULATION_SCENARIOS.map((scenario) => {
            const choiceId = confirmedSelections[scenario.id];
            const choice = scenario.choices.find((c) => c.id === choiceId);

            return (
              <article key={scenario.id} className="experience-card">
                <span className="badge badge-forest">
                  {scenario.stepNumber}. {scenario.stepLabel}
                </span>
                {choice ? (
                  <>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '1.05rem',
                        color: 'var(--forest-950)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <CheckCircle2 size={17} color="#166534" aria-hidden="true" />
                      <span>{choice.label}</span>
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.88rem',
                        color: 'var(--slate-700)',
                      }}
                    >
                      {choice.explanation}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.4rem',
                        marginTop: 'auto',
                      }}
                    >
                      {GAUGE_META.map((gauge) => (
                        <span
                          key={gauge.key}
                          className="badge"
                          style={{
                            background: 'var(--cream-100)',
                            color: 'var(--slate-900)',
                            border: '1px solid var(--border-soft)',
                          }}
                        >
                          {gauge.label} : {formatDelta(choice.deltas[gauge.key])}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <p style={{ margin: 0, color: 'var(--slate-500)', fontSize: '0.9rem' }}>
                    Aucune décision validée pour cette étape.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="panel-card"
        style={{
          marginTop: '1.2rem',
          background: 'linear-gradient(135deg, #eef7ea 0%, #fffdf8 100%)',
          borderColor: '#b7ddb0',
        }}
        aria-labelledby="first-action-heading"
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
          <Lightbulb
            size={26}
            color="#d6550a"
            style={{ flexShrink: 0, marginTop: '2px' }}
            aria-hidden="true"
          />
          <div>
            <h2
              id="first-action-heading"
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                color: 'var(--forest-950)',
              }}
            >
              Première action concrète dès cette semaine ({firstAction.scenarioTitle})
            </h2>
            <p style={{ margin: '0.45rem 0 1rem', color: 'var(--slate-900)' }}>
              {firstAction.action}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-terracotta"
                onClick={handleReplay}
              >
                <RotateCcw size={17} aria-hidden="true" />
                <span>Rejouer</span>
              </button>
              <Link to="/potions" className="btn btn-forest">
                <FlaskConical size={17} aria-hidden="true" />
                <span>Consulter les potions NIRD</span>
              </Link>
              <Link to="/experiences" className="btn btn-outline">
                <MessageSquareHeart size={17} aria-hidden="true" />
                <span>Partager notre expérience</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
