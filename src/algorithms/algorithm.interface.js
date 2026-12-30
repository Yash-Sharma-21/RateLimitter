/**
 * Algorithm contract.
 *
 * Every algorithm must implement:
 *   consume(key, options) -> Promise<Decision>
 *
 * options: { limit, windowMs, cost, store, now }
 * Decision: { allowed, remaining, limit, resetAt, retryAfterMs }
 */
export class AlgorithmInterface {
  // eslint-disable-next-line no-unused-vars
  async consume(_key, _options) {
    throw new Error('consume() must be implemented');
  }
}

export default AlgorithmInterface;