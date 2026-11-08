// Base URL of the Flask API, without a trailing slash.
// Set REACT_APP_API_URL at build time (Railway service variable / Docker build arg).
// Falls back to a local Flask server for development.
const API_URL = (process.env.REACT_APP_API_URL || 'http://127.0.0.1:5000').replace(/\/$/, '');

// Both endpoints live on the same API; the separate overrides remain for split deployments.
export const PREDICT_API = process.env.REACT_APP_PREDICT_API || API_URL;
export const EVENTS_API = process.env.REACT_APP_EVENTS_API || API_URL;
