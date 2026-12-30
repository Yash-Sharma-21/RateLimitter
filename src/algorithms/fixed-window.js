import AlgorithmInterface from "./algorithm.interface";
/**
 * Fixed Window Counter.
 * Simple, fast, but allows burst at window boundaries.
 */

export class FixedWindow extends AlgorithmInterface{
    async consume(key,{limit,windowMs,store,now=Date.now()}){
        const windowStart=Math.floor(now/windowMs)*windowMs;
        const windowKey=`${key}:${windowStart}`;
        const ttlMs=windowStart+windowMs-now;

        const count=await store.incr(windowKey,ttlMs);
        const remaining=Math.max(0,limit-count);
        const allowed=count<=limit;
        const resetAt=windowStart+windowMs;
        return {
            remaining,
            allowed,
            limit,
            resetAt,
            retryAfterMs:allowed?0:Math.max(0,resetAt-now),

        };
    }
}
export default FixedWindow;