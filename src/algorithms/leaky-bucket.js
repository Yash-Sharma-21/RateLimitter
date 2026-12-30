import { AlgorithmInterface } from './algorithm.interface.js';

/**
 * Leaky Bucket (queue-based approximation).
 * Smooths traffic: leaks at `limit / windowMs` per ms, capacity = `limit`.
 */
export class LeakyBucket extends AlgorithmInterface {
  async consume(key, { limit, windowMs, cost = 1, store, now = Date.now() }) {
    const leakRate = limit / windowMs; // units per ms
    const state = (await store.getJson(key)) || { level: 0, lastLeak: now };

    const elapsed = now - state.lastLeak;
    const leaked = elapsed * leakRate;
    const level = Math.max(0, state.level - leaked);

    const allowed = level + cost <= limit;
    const newLevel = allowed ? level + cost : level;

    await store.setJson(
      key,
      { level: newLevel, lastLeak: now },
      Math.max(windowMs, 1000),
    );

    const overflow = allowed ? 0 : level + cost - limit;
    const retryAfterMs = allowed ? 0 : Math.ceil(overflow / leakRate);

    return {
      allowed,
      remaining: Math.max(0, Math.floor(limit - newLevel)),
      limit,
      resetAt: now + Math.ceil((limit - newLevel) / leakRate),
      retryAfterMs,
    };
  }
}

export default LeakyBucket;