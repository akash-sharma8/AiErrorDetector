import {redis} from './redis.js';

export async function rateLimit(ip){
    const key = `rate:${ip}`;

    const request = await redis.incr(key);
    if(request === 1){
        await redis.expire(key,60);
    }
    return request<=10;
}