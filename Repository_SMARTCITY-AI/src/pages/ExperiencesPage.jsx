import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageSquareHeart,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import AppLayout from '../components/AppLayout.jsx';
import {
  ApiError,
  getPublicExperiences,
  isMockApiMode,
  submitExperience,
} from '../services/apiClient.js';
import {
  EXPERIENCE_THEMES,
  getThemeLabel,
  validateExperienceInput,
} from '../utils/validation.js';

function formatDateFr(isoString) {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      dateStyle: 'medium',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export default function ExperiencesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [schoolName, setSchoolName] = useState('');
  const [theme, setTheme] = useState('');
  const [body, setBody] = useState('');

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchApprovedExperiences = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await getPublicExperiences();
      setItems(Array.isArray(data?.items) ? data.items : []);
    } catch (error) {
      setLoadError(
        error instanceof ApiError
          ? error.message
          : 'Impossible de charger les expériences des écoles.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApprovedExperiences();
  }, [fetchApprovedExperiences]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    setSubmitError('');
    setSubmitSuccess('');

    const validation = validateExperienceInput({ schoolName, theme, body });
    if (!validation.valid) {
      setFieldErrors(validation.fields);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      await submitExperience(validation.values);
      setSchoolName('');
      setTheme('');
      setBody('');
      setSubmitSuccess(
        'Merci ! Votre expérience a bien été envoyée. Elle sera relue par l’équipe avant publication publique.'
      );
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.fields) {
          setFieldErrors(error.fields);
        }
        setSubmitError(error.message);
      } else {
        setSubmitError('Une erreur inattendue est survenue lors de l’envoi.');
      }
    } finally {
      setSubmitting(false);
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
          gap: '0.75rem',
        }}
      >
        <h1 className="page-header-pill">
          <MessageSquareHeart size={22} aria-hidden="true" />
          <span>Expériences des écoles</span>
        </h1>
        {isMockApiMode && (
          <span className="badge badge-terracotta">
            Mode démonstration local (API simulée)
          </span>
        )}
      </div>

      <p className="page-intro">
        Découvrez les initiatives déjà validées dans les établissements et
        partagez votre retour sans créer de compte.
      </p>

      <div className="experiences-layout">
        {/* Liste publique des expériences approuvées */}
        <section className="panel-card" aria-labelledby="approved-list-heading">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <h2
              id="approved-list-heading"
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '1.28rem',
                color: 'var(--forest-950)',
              }}
            >
              Retours des écoles
            </h2>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ minHeight: '38px', padding: '0.35rem 0.9rem', fontSize: '0.86rem' }}
              onClick={fetchApprovedExperiences}
              disabled={loading}
            >
              <RefreshCw size={15} aria-hidden="true" />
              <span>Actualiser</span>
            </button>
          </div>

          {loading && (
            <div
              className="experience-list"
              aria-busy="true"
              aria-label="Chargement des expériences"
            >
              <div className="skeleton" />
              <div className="skeleton" />
            </div>
          )}

          {!loading && loadError && (
            <div className="alert alert-error" role="alert" style={{ marginTop: '1rem' }}>
              <AlertCircle size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
              <div>
                <p style={{ margin: '0 0 0.5rem' }}>{loadError}</p>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ minHeight: '38px', padding: '0.35rem 0.9rem' }}
                  onClick={fetchApprovedExperiences}
                >
                  Réessayer
                </button>
              </div>
            </div>
          )}

          {!loading && !loadError && items.length === 0 && (
            <div className="alert alert-info" style={{ marginTop: '1rem' }}>
              <Sparkles size={19} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>
                Aucune expérience publiée pour le moment. Soyez le premier
                établissement à partager votre initiative !
              </span>
            </div>
          )}

          {!loading && !loadError && items.length > 0 && (
            <div className="experience-list">
              {items.map((item) => (
                <article key={item.id} className="experience-card">
                  <div className="experience-card-head">
                    <span className="badge badge-lime">
                      {getThemeLabel(item.theme)}
                    </span>
                    <time
                      dateTime={item.createdAt}
                      style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}
                    >
                      {formatDateFr(item.createdAt)}
                    </time>
                  </div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '1.06rem',
                      color: 'var(--forest-950)',
                    }}
                  >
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
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Formulaire de soumission */}
        <section className="panel-card" aria-labelledby="share-form-heading">
          <h2
            id="share-form-heading"
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '1.28rem',
              color: 'var(--forest-950)',
            }}
          >
            Partager une expérience
          </h2>

          {submitSuccess && (
            <div
              className="alert alert-success"
              role="status"
              style={{ marginTop: '0.9rem' }}
            >
              <CheckCircle2 size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{submitSuccess}</span>
            </div>
          )}

          {submitError && (
            <div
              className="alert alert-error"
              role="alert"
              style={{ marginTop: '0.9rem' }}
            >
              <AlertCircle size={20} style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="schoolName" className="form-label">
                Établissement
              </label>
              <input
                id="schoolName"
                name="schoolName"
                type="text"
                className="form-control"
                placeholder="Ex. Lycée Jean-Jaurès"
                maxLength={100}
                value={schoolName}
                onChange={(e) => {
                  setSchoolName(e.target.value);
                  if (fieldErrors.schoolName) {
                    setFieldErrors((prev) => ({ ...prev, schoolName: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.schoolName)}
                aria-describedby={
                  fieldErrors.schoolName ? 'schoolName-error' : 'schoolName-hint'
                }
                disabled={submitting}
              />
              {fieldErrors.schoolName ? (
                <p id="schoolName-error" className="field-error" role="alert">
                  {fieldErrors.schoolName}
                </p>
              ) : (
                <p id="schoolName-hint" className="field-hint">
                  Entre 2 et 100 caractères.
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="theme" className="form-label">
                Thème
              </label>
              <select
                id="theme"
                name="theme"
                className="form-control"
                value={theme}
                onChange={(e) => {
                  setTheme(e.target.value);
                  if (fieldErrors.theme) {
                    setFieldErrors((prev) => ({ ...prev, theme: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.theme)}
                aria-describedby={fieldErrors.theme ? 'theme-error' : undefined}
                disabled={submitting}
              >
                <option value="">Choisir un thème</option>
                {EXPERIENCE_THEMES.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {fieldErrors.theme && (
                <p id="theme-error" className="field-error" role="alert">
                  {fieldErrors.theme}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="body" className="form-label">
                Votre expérience
              </label>
              <textarea
                id="body"
                name="body"
                rows={5}
                className="form-control"
                placeholder="Décrivez votre action concrète (ex. atelier de réemploi, test de Linux en classe, migration de données)..."
                maxLength={1200}
                value={body}
                onChange={(e) => {
                  setBody(e.target.value);
                  if (fieldErrors.body) {
                    setFieldErrors((prev) => ({ ...prev, body: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.body)}
                aria-describedby={fieldErrors.body ? 'body-error' : 'body-hint'}
                disabled={submitting}
              />
              {fieldErrors.body ? (
                <p id="body-error" className="field-error" role="alert">
                  {fieldErrors.body}
                </p>
              ) : (
                <p id="body-hint" className="field-hint">
                  Entre 20 et 1 200 caractères ({body.trim().length} / 1 200).
                </p>
              )}
            </div>

            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--slate-700)' }}>
              Votre retour sera relu avant publication.
            </p>

            <button
              type="submit"
              className="btn btn-terracotta"
              disabled={submitting}
              aria-busy={submitting}
            >
              <Send size={17} aria-hidden="true" />
              <span>
                {submitting ? 'Envoi en cours…' : 'Envoyer mon expérience'}
              </span>
            </button>
          </form>
        </section>
      </div>
    </AppLayout>
  );
}
