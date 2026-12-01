import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import AppLayout from '../components/AppLayout.jsx';
import {
  ApiError,
  getPendingExperiences,
  isMockApiMode,
  reviewExperience,
} from '../services/apiClient.js';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient.js';
import { getThemeLabel } from '../utils/validation.js';

function formatDateTimeFr(isoString) {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export default function ModerationPage() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [pendingItems, setPendingItems] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [actionError, setActionError] = useState('');
  const [reviewingId, setReviewingId] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return undefined;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) {
        setSession(data?.session ?? null);
        setAuthLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession ?? null);
      }
    );

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const loadPending = useCallback(async (accessToken) => {
    if (!accessToken) return;
    setListLoading(true);
    setListError('');
    try {
      const data = await getPendingExperiences(accessToken);
      setPendingItems(Array.isArray(data?.items) ? data.items : []);
    } catch (error) {
      if (error instanceof ApiError && error.code === 'UNAUTHENTICATED') {
        setSession(null);
        if (supabase) await supabase.auth.signOut();
        setLoginError(
          'Votre session a expiré. Merci de vous reconnecter pour continuer.'
        );
      } else {
        setListError(
          error instanceof ApiError
            ? error.message
            : 'Impossible de charger les contributions en attente.'
        );
      }
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session?.access_token) {
      loadPending(session.access_token);
    } else {
      setPendingItems([]);
    }
  }, [session?.access_token, loadPending]);

  async function handleLogin(event) {
    event.preventDefault();
    if (signingIn) return;
    setLoginError('');

    if (!email.trim() || !password) {
      setLoginError('Veuillez saisir votre adresse e-mail et votre mot de passe.');
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setLoginError(
        'Supabase Auth n’est pas configuré dans .env (VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY).'
      );
      return;
    }

    setSigningIn(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setLoginError('Identifiants invalides ou accès refusé.');
        return;
      }
      setSession(data?.session ?? null);
      setPassword('');
    } catch {
      setLoginError('Impossible de joindre Supabase Auth.');
    } finally {
      setSigningIn(false);
    }
  }

  function handleDemoSignIn() {
    setLoginError('');
    setSession({
      access_token: 'mock-moderator-token',
      user: { email: 'moderation@carbonari.local' },
    });
  }

  async function handleSignOut() {
    setActionMessage('');
    setActionError('');
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
  }

  async function handleModerate(id, status) {
    if (reviewingId || !session?.access_token) return;

    setReviewingId(id);
    setActionMessage('');
    setActionError('');

    try {
      await reviewExperience(id, status, session.access_token);
      setPendingItems((prev) => prev.filter((item) => item.id !== id));
      setActionMessage(
        status === 'approved'
          ? 'Contribution approuvée : elle est désormais visible publiquement.'
          : 'Contribution refusée : elle ne sera pas publiée.'
      );
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === 'UNAUTHENTICATED') {
          setSession(null);
          if (supabase) await supabase.auth.signOut();
          setLoginError('Votre session a expiré. Veuillez vous reconnecter.');
          return;
        }
        if (error.code === 'ALREADY_REVIEWED') {
          setActionError(
            'Cette contribution a déjà été modérée entre-temps. La liste vient d’être actualisée.'
          );
          await loadPending(session.access_token);
          return;
        }
        setActionError(error.message);
      } else {
        setActionError('Erreur lors de la modération.');
      }
    } finally {
      setReviewingId(null);
    }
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
          <ShieldCheck size={22} aria-hidden="true" />
          <span>Modération de l’équipe</span>
        </h1>

        {session && (
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleSignOut}
          >
            <LogOut size={17} aria-hidden="true" />
            <span>Se déconnecter</span>
          </button>
        )}
      </div>

      <p className="page-intro">
        Espace réservé à l’équipe Carbonari via Supabase Auth pour relire les
        expériences en attente.
      </p>

      {authLoading ? (
        <div className="panel-card" style={{ marginTop: '1.25rem' }}>
          <p style={{ margin: 0 }}>Vérification de la session en cours…</p>
        </div>
      ) : !session ? (
        <section
          className="panel-card"
          style={{ marginTop: '1.25rem', maxWidth: '520px' }}
          aria-labelledby="moderation-login-heading"
        >
          <h2
            id="moderation-login-heading"
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '1.28rem',
              color: 'var(--forest-950)',
            }}
          >
            Connexion modérateur
          </h2>

          {!isSupabaseConfigured && (
            <div className="alert alert-info" style={{ marginTop: '0.9rem' }}>
              <AlertCircle size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>Configuration Supabase absente :</strong> renseignez{' '}
                <code>VITE_SUPABASE_URL</code> et{' '}
                <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> dans <code>.env</code>{' '}
                pour l’authentification réelle.
              </div>
            </div>
          )}

          {loginError && (
            <div
              className="alert alert-error"
              role="alert"
              style={{ marginTop: '0.9rem' }}
            >
              <AlertCircle size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{loginError}</span>
            </div>
          )}

          <form className="form-stack" onSubmit={handleLogin} noValidate>
            <div className="form-field">
              <label htmlFor="mod-email" className="form-label">
                Adresse e-mail
              </label>
              <input
                id="mod-email"
                type="email"
                autoComplete="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={signingIn}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="mod-password" className="form-label">
                Mot de passe
              </label>
              <input
                id="mod-password"
                type="password"
                autoComplete="current-password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={signingIn}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-forest"
              disabled={signingIn}
              aria-busy={signingIn}
            >
              <LogIn size={17} aria-hidden="true" />
              <span>
                {signingIn ? 'Connexion en cours…' : 'Se connecter avec Supabase'}
              </span>
            </button>
          </form>

          {isMockApiMode && !isSupabaseConfigured && (
            <div
              style={{
                marginTop: '1.1rem',
                paddingTop: '1rem',
                borderTop: '1px dashed var(--border-soft)',
              }}
            >
              <button
                type="button"
                className="btn btn-terracotta"
                onClick={handleDemoSignIn}
              >
                <ShieldCheck size={17} aria-hidden="true" />
                <span>Tester la modération (mode simulé local)</span>
              </button>
            </div>
          )}
        </section>
      ) : (
        <section
          className="panel-card"
          style={{ marginTop: '1.25rem' }}
          aria-labelledby="pending-heading"
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <div>
              <h2
                id="pending-heading"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  color: 'var(--forest-950)',
                }}
              >
                Contributions en attente ({pendingItems.length})
              </h2>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'var(--slate-500)' }}>
                Connecté en tant que : <strong>{session.user?.email}</strong>
              </p>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => loadPending(session.access_token)}
              disabled={listLoading}
            >
              <RefreshCw size={15} aria-hidden="true" />
              <span>Actualiser</span>
            </button>
          </div>

          {actionMessage && (
            <div
              className="alert alert-success"
              role="status"
              style={{ marginTop: '1rem' }}
            >
              <CheckCircle2 size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{actionMessage}</span>
            </div>
          )}

          {actionError && (
            <div
              className="alert alert-error"
              role="alert"
              style={{ marginTop: '1rem' }}
            >
              <AlertCircle size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{actionError}</span>
            </div>
          )}

          {listLoading && (
            <div className="experience-list" aria-busy="true">
              <div className="skeleton" />
              <div className="skeleton" />
            </div>
          )}

          {!listLoading && listError && (
            <div className="alert alert-error" role="alert" style={{ marginTop: '1rem' }}>
              <AlertCircle size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{listError}</span>
            </div>
          )}

          {!listLoading && !listError && pendingItems.length === 0 && (
            <div className="alert alert-info" style={{ marginTop: '1rem' }}>
              <CheckCircle2 size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>Toutes les contributions en attente ont été relues.</span>
            </div>
          )}

          {!listLoading && !listError && pendingItems.length > 0 && (
            <div className="experience-list">
              {pendingItems.map((item) => {
                const isBusy = reviewingId === item.id;
                return (
                  <article key={item.id} className="experience-card">
                    <div className="experience-card-head">
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-lime">
                          {getThemeLabel(item.theme)}
                        </span>
                        <span className="badge badge-terracotta">En attente</span>
                      </div>
                      <time
                        dateTime={item.createdAt}
                        style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}
                      >
                        Soumis le {formatDateTimeFr(item.createdAt)}
                      </time>
                    </div>

                    <h3 style={{ margin: 0, fontSize: '1.08rem' }}>
                      {item.schoolName}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        color: 'var(--slate-700)',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {item.body}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        gap: '0.75rem',
                        flexWrap: 'wrap',
                        marginTop: '0.4rem',
                      }}
                    >
                      <button
                        type="button"
                        className="btn btn-forest"
                        disabled={isBusy}
                        onClick={() => handleModerate(item.id, 'approved')}
                      >
                        <Check size={17} aria-hidden="true" />
                        <span>{isBusy ? 'Traitement…' : 'Approuver'}</span>
                      </button>

                      <button
                        type="button"
                        className="btn btn-danger"
                        disabled={isBusy}
                        onClick={() => handleModerate(item.id, 'rejected')}
                      >
                        <X size={17} aria-hidden="true" />
                        <span>{isBusy ? 'Traitement…' : 'Refuser'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </AppLayout>
  );
}
