import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Award,
  FlaskConical,
  Gamepad2,
  Home,
  Menu,
  MessageSquareHeart,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { VillageLogo } from './VillageIllustrations.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', icon: Home, end: true },
  { to: '/simulation', label: 'Simulation', icon: Gamepad2 },
  { to: '/bilan', label: 'Bilan du village', icon: Award },
  { to: '/potions', label: 'Les potions NIRD', icon: FlaskConical },
  { to: '/experiences', label: 'Expériences des écoles', icon: MessageSquareHeart },
  { to: '/moderation', label: 'Modération', icon: ShieldCheck },
];

export default function AppLayout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    }
    if (drawerOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
    return undefined;
  }, [drawerOpen]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      {drawerOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`app-sidebar ${drawerOpen ? 'is-open' : ''}`}
        aria-label="Navigation principale"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Link
            to="/"
            className="sidebar-brand"
            onClick={() => setDrawerOpen(false)}
          >
            <VillageLogo size={40} />
            <span>
              Le Village
              <br />
              Résistant
            </span>
          </Link>
          {drawerOpen && (
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
            >
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>

        <nav className="sidebar-nav" aria-label="Menu du village">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setDrawerOpen(false)}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-sign">
          <strong>Démarche NIRD</strong>
          <p style={{ margin: '0.25rem 0 0' }}>
            Ensemble pour une école numérique inclusive, responsable et durable.
          </p>
        </div>

        <div className="sidebar-credit">
          <Users size={16} aria-hidden="true" />
          <span>Équipe Carbonari</span>
        </div>
      </aside>

      <div className="app-main-col">
        <div className="mobile-topbar">
          <Link to="/" className="sidebar-brand" style={{ fontSize: '1rem' }}>
            <VillageLogo size={32} />
            <span>Le Village Résistant</span>
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-label="Ouvrir le menu de navigation"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>

        <header
          className="app-banner"
          style={{ backgroundImage: "url('/images/banner-landscape.jpg')" }}
        >
          <div className="app-banner-inner">
            <p className="app-tagline">
              Faire les bons choix aujourd’hui… pour une école plus autonome demain !
            </p>
            <div className="app-banner-actions">
              <span className="badge badge-forest">Démarche NIRD</span>
              <Link to="/moderation" className="btn btn-forest" style={{ padding: '0.45rem 1rem', fontSize: '0.88rem' }}>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Modération</span>
              </Link>
            </div>
          </div>
        </header>

        <main id="main-content" className="app-content" tabIndex={-1}>
          {children}
        </main>

        <footer className="site-footer">
          <div className="site-footer-inner">
            <span>
              <strong>Le Village Résistant</strong> — Équipe Carbonari (Zekerya Weddou &amp; Mouadh Yahya Haibou)
            </span>
            <Link to="/potions#credits-visuels">Crédits des ressources visuelles</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
