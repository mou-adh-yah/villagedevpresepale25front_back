/**
 * Illustrations vectorielles intégrées :
 * - Logo du Village Résistant
 * - Scène interactive de l'atelier du village (s'illumine quand Linux est testé)
 * - Roue de la démarche NIRD
 * - Illustrations des cartes de choix
 */

export function VillageLogo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#E6F4E8" stroke="#4FA93C" strokeWidth="2.5" />
      <path d="M12 45C18 39 46 39 52 45C46 53 18 53 12 45Z" fill="#2E8C54" />
      <rect x="21" y="29" width="22" height="16" rx="2" fill="#FFFDF8" stroke="#0F4C2E" strokeWidth="2" />
      <path d="M17 30L32 17L47 30H17Z" fill="#D6550A" stroke="#0F4C2E" strokeWidth="2" strokeLinejoin="round" />
      <rect x="29" y="36" width="6" height="9" rx="1" fill="#8B4A1E" />
      <rect x="24" y="33" width="4" height="4" rx="0.5" fill="#FDE68A" stroke="#0F4C2E" strokeWidth="1" />
      <rect x="36" y="33" width="4" height="4" rx="0.5" fill="#FDE68A" stroke="#0F4C2E" strokeWidth="1" />
      <circle cx="48" cy="20" r="5" fill="#FBBF24" />
    </svg>
  );
}

export function NirdWheelDiagram() {
  return (
    <svg
      viewBox="0 0 220 220"
      width="150"
      height="150"
      role="img"
      aria-label="Schéma circulaire NIRD : Inclusion, Responsabilité, Durabilité"
    >
      <circle cx="110" cy="110" r="88" fill="#FFFDF8" stroke="#DFD4BC" strokeWidth="2" />
      <path
        d="M110 34 A76 76 0 0 1 176 148"
        fill="none"
        stroke="#2577A8"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M168 158 A76 76 0 0 1 44 148"
        fill="none"
        stroke="#4FA93C"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M40 136 A76 76 0 0 1 100 34"
        fill="none"
        stroke="#EC6D18"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <circle cx="110" cy="110" r="42" fill="#0F4C2E" />
      <text
        x="110"
        y="116"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="19"
        fontWeight="800"
        fontFamily="Fraunces, Georgia, serif"
      >
        NIRD
      </text>
      <text x="110" y="22" textAnchor="middle" fill="#0F4C2E" fontSize="11" fontWeight="700">
        Inclusion
      </text>
      <text x="166" y="196" textAnchor="middle" fill="#1B6B41" fontSize="11" fontWeight="700">
        Durabilité
      </text>
      <text x="52" y="196" textAnchor="middle" fill="#AF4206" fontSize="11" fontWeight="700">
        Responsabilité
      </text>
    </svg>
  );
}

export function VillageWorkshopScene({ isLit }) {
  return (
    <div className={`workshop-card ${isLit ? 'is-lit' : ''}`}>
      <svg
        viewBox="0 0 320 175"
        width="100%"
        role="img"
        aria-label={
          isLit
            ? 'Atelier du village illuminé : fenêtres dorées allumées après avoir choisi de tester Linux'
            : 'Atelier du village en veille en attente d’une initiative libre'
        }
      >
        <defs>
          <radialGradient id="workshopGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ciel */}
        <rect
          x="0"
          y="0"
          width="320"
          height="175"
          rx="12"
          fill={isLit ? '#E0F2FE' : '#E7ECE8'}
        />

        {/* Halo lumineux quand Linux est sélectionné */}
        {isLit && <circle cx="160" cy="105" r="88" fill="url(#workshopGlow)" />}

        {/* Collines */}
        <path
          d="M0 132 Q80 105 170 128 T320 122 L320 175 L0 175 Z"
          fill={isLit ? '#65A30D' : '#84A98C'}
        />
        <path
          d="M0 148 Q120 132 230 148 T320 142 L320 175 L0 175 Z"
          fill={isLit ? '#2E8C54' : '#52796F'}
        />

        {/* Bâtiment de l'atelier */}
        <rect
          x="86"
          y="74"
          width="148"
          height="74"
          rx="4"
          fill="#FAF5E8"
          stroke="#0F4C2E"
          strokeWidth="2.5"
        />
        {/* Toit */}
        <path
          d="M72 76 L160 32 L248 76 Z"
          fill="#D6550A"
          stroke="#0F4C2E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Lanterne d'atelier */}
        <circle
          cx="160"
          cy="56"
          r="9"
          fill={isLit ? '#FACC15' : '#CBD5E1'}
          stroke="#0F4C2E"
          strokeWidth="2"
        />
        {/* Porte */}
        <rect
          x="145"
          y="108"
          width="30"
          height="40"
          rx="3"
          fill="#8B4A1E"
          stroke="#0F4C2E"
          strokeWidth="2"
        />
        {/* Fenêtres qui s'illuminent */}
        <rect
          x="100"
          y="92"
          width="30"
          height="26"
          rx="3"
          fill={isLit ? '#FDE047' : '#94A3B8'}
          stroke="#0F4C2E"
          strokeWidth="2"
        />
        <rect
          x="190"
          y="92"
          width="30"
          height="26"
          rx="3"
          fill={isLit ? '#FDE047' : '#94A3B8'}
          stroke="#0F4C2E"
          strokeWidth="2"
        />
        {/* Écriteau Atelier Linux */}
        <rect
          x="114"
          y="67"
          width="92"
          height="16"
          rx="4"
          fill={isLit ? '#0F4C2E' : '#475569'}
        />
        <text
          x="160"
          y="78.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
        >
          {isLit ? 'ATELIER LINUX ACTIF' : 'ATELIER DU LYCÉE'}
        </text>
      </svg>
      <p className="workshop-caption" aria-live="polite">
        {isLit
          ? 'L’atelier du village s’illumine : le poste témoin sous Linux redonne vie aux machines !'
          : 'L’atelier du village attend votre choix matériel pour s’animer.'}
      </p>
    </div>
  );
}

export function ChoiceIllustration({ iconType }) {
  const configs = {
    'laptop-new': { bg: '#E0F2FE', accent: '#0369A1', label: 'NEUF' },
    'linux-test': { bg: '#ECFCCB', accent: '#3F6212', label: 'LINUX' },
    reuse: { bg: '#DCFCE7', accent: '#166534', label: 'RÉEMPLOI' },
    proprietary: { bg: '#FEE2E2', accent: '#991B1B', label: 'PROPRIÉTAIRE' },
    'libre-suite': { bg: '#DCFCE7', accent: '#166534', label: 'LIBRE' },
    coexist: { bg: '#FEF3C7', accent: '#92400E', label: 'MIXTE' },
    'single-cloud': { bg: '#F1F5F9', accent: '#334155', label: 'UNIQUE' },
    interoperable: { bg: '#DCFCE7', accent: '#166534', label: 'OUVERT' },
    'export-check': { bg: '#FFEDD5', accent: '#9A3412', label: 'EXPORT' },
  };
  const cfg = configs[iconType] || { bg: '#E6F4E8', accent: '#0F4C2E', label: 'NIRD' };

  return (
    <div
      style={{
        background: cfg.bg,
        borderRadius: '12px',
        padding: '0.65rem 0.85rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1px solid rgba(15, 76, 46, 0.12)',
      }}
      aria-hidden="true"
    >
      <svg width="42" height="32" viewBox="0 0 42 32" fill="none">
        <rect x="6" y="4" width="30" height="20" rx="3" fill="#FFFDF8" stroke={cfg.accent} strokeWidth="2.2" />
        <path d="M2 26H40" stroke={cfg.accent} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="21" cy="14" r="5" fill={cfg.accent} opacity="0.22" />
        <circle cx="21" cy="14" r="2.5" fill={cfg.accent} />
      </svg>
      <span
        style={{
          fontSize: '0.72rem',
          fontWeight: 800,
          letterSpacing: '0.05em',
          color: cfg.accent,
        }}
      >
        {cfg.label}
      </span>
    </div>
  );
}
