// Base URL of the Flask API.
//
// Set REACT_APP_API_URL at build time (Railway service variable / Docker build arg) to the API's
// public URL, e.g. https://mmathxyz-production-25c9.up.railway.app. Create React App inlines it into
// the bundle, so changing it requires a rebuild/redeploy of the web service.
//
// For local development only (`npm start`), an unset variable falls back to a local Flask server.
// Production builds never fall back to localhost: a missing variable is logged loudly instead.

// Trim whitespace and trailing slashes, and default to https:// when the scheme was left off
// (a bare "host.up.railway.app" would otherwise be treated as a relative path).
const normalizeBase = (raw) => {
  const value = (raw || '').trim().replace(/\/+$/, '');
  if (!value) return '';
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
};

const LOCAL_API = 'http://127.0.0.1:5000';
const isProduction = process.env.NODE_ENV === 'production';

const API_URL = normalizeBase(process.env.REACT_APP_API_URL) || (isProduction ? '' : LOCAL_API);

if (!API_URL) {
  // eslint-disable-next-line no-console
  console.error(
    'REACT_APP_API_URL was not set when this bundle was built, so API calls have no base URL. ' +
      'Set it on the web service (e.g. https://mmathxyz-production-25c9.up.railway.app) and redeploy.'
  );
}

// Both endpoints live on the same API; the separate overrides remain for split deployments.
export const PREDICT_API = normalizeBase(process.env.REACT_APP_PREDICT_API) || API_URL;
export const EVENTS_API = normalizeBase(process.env.REACT_APP_EVENTS_API) || API_URL;
