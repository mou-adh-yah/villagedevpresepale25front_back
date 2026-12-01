import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  FlaskConical,
  Gamepad2,
  Home,
  Leaf,
  MessageSquareHeart,
  Play,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext.jsx';
import { NirdWheelDiagram, VillageLogo } from '../components/VillageIllustrations.jsx';

export default function HomePage() {
  const navigate = useNavigate();
  const { startSimulation } = useSimulation();

  function handleLaunchSimulation() {
    startSimulation();
    navigate('/simulation');
  }

  return (
    <div className="landing-shell">
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      <header className="landing-topbar">
        <div className="landing-topbar-inner">
          <Link to="/" className="brand-link">
            <VillageLogo size={40} />
            <span>Le Village Résistant</span>
          </Link>

          <nav className="landing-nav-pill" aria-label="Navigation principale">
            <Link to="/" className="landing-nav-link active">
              <Home size={16} aria-hidden="true" />
              <span>Accueil</span>
            </Link>
            <Link to="/simulation" className="landing-nav-link">
              <Gamepad2 size={16} aria-hidden="true" />
              <span>Simulation</span>
            </Link>
            <Link to="/potions" className="landing-nav-link">
              <FlaskConical size={16} aria-hidden="true" />
              <span>Potions NIRD</span>
            </Link>
            <Link to="/experiences" className="landing-nav-link">
              <MessageSquareHeart size={16} aria-hidden="true" />
              <span>Expériences</span>
            </Link>
          </nav>

          <Link to="/moderation" className="btn btn-forest">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>Se connecter</span>
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div>
              <span className="hero-kicker">
                <Leaf size={16} aria-hidden="true" />
                <span>Démarche NIRD • Équipe Carbonari</span>
              </span>
              <h1 id="hero-title" className="hero-title">
                Ton lycée peut-il tenir tête à{' '}
                <span className="hero-title-accent">Goliath ?</span>
              </h1>
              <p className="hero-subtitle">
                Ensemble, vers une école numérique durable !
              </p>
              <p className="hero-desc">
                Prenez trois décisions concrètes pour votre établissement — matériel,
                licences et plateforme — et observez leur impact sur l’autonomie, le
                budget, l’écologie et l’inclusion du village.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-terracotta"
                  onClick={handleLaunchSimulation}
                >
                  <Play size={18} aria-hidden="true" />
                  <span>Défendre mon village</span>
                </button>
                <Link to="/potions" className="btn btn-outline">
                  <FlaskConical size={17} aria-hidden="true" />
                  <span>Découvrir les potions NIRD</span>
                </Link>
              </div>
            </div>

            <div className="hero-visual-card">
              <img
                src="/images/hero-village.jpg"
                alt="Illustration du lycée du Village Résistant entouré de nature"
              />
              <div className="hero-signpost" aria-hidden="true">
                <span className="signpost-plank">Autonomie</span>
                <span className="signpost-plank">Responsabilité</span>
                <span className="signpost-plank">Durabilité</span>
              </div>
            </div>
          </div>
        </section>

        <section className="pillars-strip" aria-label="Les trois piliers NIRD">
          <article className="pillar-card">
            <div className="pillar-icon">
              <Users size={22} aria-hidden="true" />
            </div>
            <div>
              <h2>Inclusion</h2>
              <p>Une école accessible pour tous les élèves</p>
            </div>
          </article>
          <article className="pillar-card">
            <div className="pillar-icon">
              <ShieldCheck size={22} aria-hidden="true" />
            </div>
            <div>
              <h2>Responsabilité</h2>
              <p>Un numérique éthique et maîtrisé</p>
            </div>
          </article>
          <article className="pillar-card">
            <div className="pillar-icon">
              <Leaf size={22} aria-hidden="true" />
            </div>
            <div>
              <h2>Durabilité</h2>
              <p>Réemployer et allonger la vie du matériel</p>
            </div>
          </article>
        </section>

        <section className="adventure-section" aria-labelledby="adventure-heading">
          <h2 id="adventure-heading" className="section-heading">
            Découvrez notre aventure
          </h2>

          <div className="adventure-grid">
            <article className="adventure-card">
              <div>
                <div className="adventure-card-icon">
                  <Gamepad2 size={24} aria-hidden="true" />
                </div>
                <h3>Simulation</h3>
                <p>
                  Prenez 3 décisions clés pour défendre votre lycée et suivez vos
                  quatre jauges en direct.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-forest"
                onClick={handleLaunchSimulation}
              >
                <span>Jouer maintenant</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>

            <article className="adventure-card">
              <div>
                <div className="adventure-card-icon">
                  <FlaskConical size={24} aria-hidden="true" />
                </div>
                <h3>Les potions NIRD</h3>
                <p>
                  Des fiches concrètes sur le réemploi, les logiciels libres et la
                  maîtrise des données.
                </p>
              </div>
              <Link to="/potions" className="btn btn-forest">
                <span>Explorer</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article className="adventure-card">
              <div>
                <div className="adventure-card-icon">
                  <MessageSquareHeart size={24} aria-hidden="true" />
                </div>
                <h3>Expériences des écoles</h3>
                <p>
                  Découvrez les retours d’autres établissements et partagez votre
                  propre initiative.
                </p>
              </div>
              <Link to="/experiences" className="btn btn-forest">
                <span>Voir les expériences</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            <article className="adventure-card adventure-card-featured">
              <div>
                <h3>Qu’est-ce que le NIRD ?</h3>
                <p>
                  Une démarche pour un Numérique Inclusif, Responsable et Durable au
                  cœur des lycées et collèges.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.75rem' }}>
                  <NirdWheelDiagram />
                </div>
              </div>
              <Link to="/potions" className="btn btn-outline">
                <span>En savoir plus</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>
            <strong>Le Village Résistant</strong> • Équipe Carbonari — Zekerya Weddou &amp; Mouadh Yahya Haibou • Version 1.0
          </span>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/potions#credits-visuels">Crédits visuels</Link>
            <Link to="/moderation">Espace modération</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
