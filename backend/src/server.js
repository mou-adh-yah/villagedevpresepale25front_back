import { createApp } from './app.js';
import { createSupabase } from './supabase.js';

const {
  PORT = '3000',
  FRONTEND_ORIGIN: frontendOrigin,
  SUPABASE_URL: url,
  SUPABASE_PUBLISHABLE_KEY: publishableKey,
  SUPABASE_SECRET_KEY: secretKey,
} = process.env;

function validOrigin(value) {
  try {
    const parsed = new URL(value);
    return ['http:', 'https:'].includes(parsed.protocol) && parsed.origin === value;
  } catch {
    return false;
  }
}

const port = Number(PORT);
if (!validOrigin(url) || !publishableKey || !secretKey || publishableKey === secretKey ||
    (frontendOrigin && !validOrigin(frontendOrigin)) ||
    !Number.isInteger(port) || port < 1 || port > 65_535) {
  console.error('Configuration invalide. Vérifiez les variables indiquées dans .env.example.');
  process.exit(1);
}

const supabase = createSupabase({ url, publishableKey, secretKey });
createApp({ supabase, frontendOrigin }).listen(port, () => {
  console.log(`API du Village Résistant en écoute sur le port ${port}.`);
});
