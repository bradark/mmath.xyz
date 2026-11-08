// API endpoints. Override with REACT_APP_PREDICT_API / REACT_APP_EVENTS_API in a .env file.
export const PREDICT_API = process.env.REACT_APP_PREDICT_API || 'http://18.216.118.198:5000';
export const EVENTS_API = process.env.REACT_APP_EVENTS_API || 'http://127.0.0.1:5000';
