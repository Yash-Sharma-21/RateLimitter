import AlgorithmInterface from "./algorithm.interface";

/**
 * Sliding Window Log.
 * Exact but memory-heavy — stores each request timestamp.
 */

export class SlidingWindowLog extends AlgorithmInterface{
    async consume(key,{limit,windowMs,store,now=Date.now()}){
        const cutoff=now-windowMs;

        const log= await store.getLog(key);
        const filtered=log.filter((t)=>t>cutoff);
        const allowed=filtered.length<limit;
        if(allowed) filtered.push(now);
        await store.setLog(key,filtered,windowMs);
        const oldest = filtered.length?Math.min(...filtered):now;
        const resetAt=oldest+windowMs;
        return {
            allowed,
            remaining:Math.max(0,limit-filtered.length),
            limit,resetAt,
            retryAfterMs:allowed?0:Math.max(0,resetAt-now),

        };
    }

}
export default SlidingWindowLog;