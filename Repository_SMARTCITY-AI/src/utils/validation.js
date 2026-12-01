export const EXPERIENCE_THEMES = [
  { value: 'reuse', label: 'Réemploi' },
  { value: 'open_source', label: 'Logiciels libres' },
  { value: 'data', label: 'Données' },
];

export const VALID_THEME_VALUES = EXPERIENCE_THEMES.map((item) => item.value);

export function getThemeLabel(themeValue) {
  return EXPERIENCE_THEMES.find((item) => item.value === themeValue)?.label ?? themeValue;
}

export function validateExperienceInput({ schoolName = '', theme = '', body = '' }) {
  const cleanSchoolName = schoolName.trim();
  const cleanTheme = theme.trim();
  const cleanBody = body.trim();
  const fields = {};

  if (cleanSchoolName.length < 2 || cleanSchoolName.length > 100) {
    fields.schoolName =
      'Le nom de l’établissement doit contenir entre 2 et 100 caractères.';
  }

  if (!VALID_THEME_VALUES.includes(cleanTheme)) {
    fields.theme = 'Veuillez choisir un thème parmi Réemploi, Logiciels libres ou Données.';
  }

  if (cleanBody.length < 20 || cleanBody.length > 1200) {
    fields.body =
      'Votre retour d’expérience doit contenir entre 20 et 1 200 caractères.';
  }

  return {
    valid: Object.keys(fields).length === 0,
    values: {
      schoolName: cleanSchoolName,
      theme: cleanTheme,
      body: cleanBody,
    },
    fields,
  };
}
