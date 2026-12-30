import dotenv from 'dotenv';
dotenv.config();

const toBool = (v, def = false) =>
  v === undefined ? def : ['1', 'true', 'yes', 'on'].includes(String(v).toLowerCase());

const toInt = (v, def) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? n : def;
};

export const env = Object.freeze({
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: toInt(process.env.PORT, 3000),
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',

  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  REDIS_ENABLED: toBool(process.env.REDIS_ENABLED, false),

  DEFAULT_LIMIT: toInt(process.env.DEFAULT_LIMIT, 100),
  DEFAULT_WINDOW_MS: toInt(process.env.DEFAULT_WINDOW_MS, 60_000),

  API_KEY_HEADER: process.env.API_KEY_HEADER || 'x-api-key',
});

export default env;