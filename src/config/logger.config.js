
import pino from 'pino';
import env from './env.js';

export const logger = pino({
  level: env.LOG_LEVEL,
  base: { service: 'rate-limiter', env: env.NODE_ENV },
  timestamp: pino.stdTimeFunctions.isoTime,
});

export default logger;