import Redis from "ioredis";
import logger from "./logger.config";
import env from "./env";

let client=null;

export function getRedisClient(){
    if(!env.REDIS_ENABLED)return null;
    if (client)return client;
    
    client=new Redis(env.REDIS_URL,{
        maxRetriesPerRequest:3,
        enableReadyCheck:true,
        lazyConnect:false,
        retryStrategy:(times)=>Math.min(times*100,2000),//1s=1000ms
    });
    client.on('connect',()=>logger.info('redis connected'));
    client.on('error',(err)=>logger.info({err},'redis error'));
    client.on('close',()=>logger.warn('redis connection closed'));
    return client;
}
export async function closeRedis() {
    if(client){
        await client.quit();
        client=null;

    }
    
}

export default{getRedisClient,closeRedis};
