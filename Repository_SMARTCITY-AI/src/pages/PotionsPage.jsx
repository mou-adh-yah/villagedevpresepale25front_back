import { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import AppLayout from '../components/AppLayout.jsx';
import { NIRD_PILLARS, POTIONS_DATA } from '../data/potionsData.js';

export default function PotionsPage() {
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [expandedIds, setExpandedIds] = useState({});

  const filteredPotions =
    selectedPillar === 'all'
      ? POTIONS_DATA
      : POTIONS_DATA.filter((potion) => potion.pillar === selectedPillar);

  function toggleCard(id) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <AppLayout>
      <h1 className="page-header-pill">
        <FlaskConical size={22} aria-hidden="true" />
        <span>Les potions NIRD</span>
      </h1>
      <p className="page-intro">
        Des solutions concrètes pour le réemploi, les logiciels libres et la
        maîtrise des données dans votre établissement.
      </p>

      <div
        className="filter-pills"
        role="group"
        aria-label="Filtrer les potions par pilier NIRD"
      >
        {NIRD_PILLARS.map((pillar) => {
          const active = selectedPillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              aria-pressed={active}
              className={`filter-pill ${active ? 'is-active' : ''}`}
              onClick={() => setSelectedPillar(pillar.id)}
            >
              {pillar.label}
            </button>
          );
        })}
      </div>

      <div className="potions-grid">
        {filteredPotions.map((potion) => {
          const isExpanded = Boolean(expandedIds[potion.id]);
          return (
            <article key={potion.id} className="potion-card">
              <div className="potion-media">
                <img src={potion.image} alt={potion.imageAlt} />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                }}
              >
                <span className="badge badge-lime">Pilier : {potion.pillar}</span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.22rem',
                  color: 'var(--forest-950)',
                }}
              >
                {potion.title}
              </h2>

              <p style={{ margin: 0, color: 'var(--slate-700)', fontSize: '0.94rem' }}>
                {potion.shortSummary}
              </p>

              <div className="potion-meta-box">
                <div>
                  <strong style={{ color: 'var(--forest-950)' }}>
                    Action concrète :
                  </strong>{' '}
                  <span>{potion.action}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--forest-950)' }}>
                    Ressource utile :
                  </strong>{' '}
                  <a
                    href={potion.resource.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontWeight: 600,
                    }}
                  >
                    <span>{potion.resource.label}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {isExpanded && (
                <div
                  id={`potion-details-${potion.id}`}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border-soft)',
                    borderRadius: '12px',
                    padding: '0.85rem 1rem',
                  }}
                >
                  <strong
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      marginBottom: '0.45rem',
                      fontSize: '0.92rem',
                    }}
                  >
                    <Sparkles size={15} color="#d6550a" aria-hidden="true" />
                    <span>Étapes de mise en place</span>
                  </strong>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: '1.2rem',
                      display: 'grid',
                      gap: '0.35rem',
                      fontSize: '0.9rem',
                      color: 'var(--slate-700)',
                    }}
                  >
                    {potion.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              <button
                type="button"
                className="btn btn-terracotta"
                style={{ marginTop: 'auto' }}
                aria-expanded={isExpanded}
                aria-controls={`potion-details-${potion.id}`}
                onClick={() => toggleCard(potion.id)}
              >
                <span>{isExpanded ? 'Masquer la fiche' : 'Voir la fiche'}</span>
                {isExpanded ? (
                  <ChevronUp size={17} aria-hidden="true" />
                ) : (
                  <ChevronDown size={17} aria-hidden="true" />
                )}
              </button>
            </article>
          );
        })}
      </div>

      <section
        id="credits-visuels"
        className="panel-card"
        style={{ marginTop: '2rem' }}
        aria-labelledby="credits-heading"
      >
        <h2
          id="credits-heading"
          style={{
            margin: '0 0 0.6rem',
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <BookOpen size={19} aria-hidden="true" />
          <span>Crédits des ressources visuelles</span>
        </h2>
        <ul
          style={{
            margin: 0,
            paddingLeft: '1.25rem',
            color: 'var(--slate-700)',
            fontSize: '0.92rem',
            display: 'grid',
            gap: '0.35rem',
          }}
        >
          <li>
            Illustrations du village, de la bannière et des potions NIRD :
            créations visuelles originales générées pour le projet{' '}
            <strong>Le Village Résistant</strong> (Équipe Carbonari, 2026).
          </li>
          <li>
            Schémas vectoriels (logo du village, roue NIRD, atelier du village
            interactif et vignettes de simulation) : composants SVG originaux
            conçus par l’Équipe Carbonari.
          </li>
          <li>
            Icônes d’interface : bibliothèque open-source{' '}
            <a
              href="https://lucide.dev/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Lucide Icons
            </a>{' '}
            (licence ISC).
          </li>
          <li>
            Polices typographiques : <em>Fraunces</em> et{' '}
            <em>Plus Jakarta Sans</em> (Google Fonts, licence SIL Open Font).
          </li>
        </ul>
      </section>
    </AppLayout>
  );
}
