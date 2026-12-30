import AlgorithmInterface from "./algorithm.interface";

export class TokenBucket extends AlgorithmInterface{
    async consume(key,{limit,windowMs,cost=1,store,now=Date.now()}){
        const refillRate=limit/windowMs;

        const state=(await store.getJson(key))||{
            tokens:limit,
            lastRefill:now,
        };
        const elapsed=now-state.lastRefill;
        const refill=elapsed*refillRate;
        const tokens=Math.min(limit,state.tokens+refill);

        const allowed=tokens>=cost;
        const newTokens=allowed?tokens-cost:tokens;

        await store.setJson(
            key,{tokens:newTokens,lastRefill:now,},
            Math.max(1000,windowMs)
        );
        const deficit = allowed ? 0 : cost - tokens;
        const retryAfterMs = allowed ? 0 : Math.ceil(deficit / refillRate);
        const resetAt = now + Math.ceil((limit - newTokens) / refillRate);

        return {
          allowed,
          remaining: Math.floor(newTokens),
          limit,
          resetAt,
          retryAfterMs,
        };
    }
}

export default TokenBucket;