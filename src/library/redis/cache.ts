import { redis } from "@configs/redis";
import { RedisHelper } from "@library/redis/helpers";

const get = async <T>(key: string): Promise<T | null> => {
  const value = await redis.get(key);
  return value === null || typeof value === "undefined" ? null : (JSON.parse(value) as T);
};

const set = async <T>(key: string, value: T, expirationInSeconds: number): Promise<"OK"> =>
  redis.setex(key, expirationInSeconds, JSON.stringify(value));

const deleteByPattern = async (pattern: string): Promise<number> => {
  const keys = await RedisHelper.scanByPattern(redis, pattern);
  return keys.length > 0 ? redis.del(...keys) : 0;
};

export const RedisCache = { get, set, deleteByPattern };
