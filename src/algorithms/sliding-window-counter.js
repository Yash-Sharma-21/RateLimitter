import AlgorithmInterface from "./algorithm.interface";

export class SlidingWindowCounter extends AlgorithmInterface{
    async consume(key,{limit,windowMs,store,now=Date.now()}){
        const windowStart=Math.floor(now/windowMs)*windowMs;
        const prevStart=windowStart-windowMs;
        const currKey=`${key}:${windowStart}`;
        const prevKey=`${key}:${prevStart}`;

        const [currCount,prevCount]=await Promise.all([
            store.get(currKey),
            store.get(prevKey),
        ]);
        const elapsed=now-windowStart;
        const weight=1-elapsed/windowMs;
        const estimated=(currCount||0)+(prevCount||0)*weight;
        
        const allowed=estimated<limit;
        if (allowed) await store.incr(currKey, windowMs * 2);

    const resetAt = windowStart + windowMs;

    return {
      allowed,
      remaining: Math.max(0, Math.floor(limit - estimated - (allowed ? 1 : 0))),
      limit,
      resetAt,
      retryAfterMs: allowed ? 0 : Math.max(0, resetAt - now),
    };
  }
}

export default SlidingWindowCounter;
