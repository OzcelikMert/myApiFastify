import { RedisCache } from "@library/redis/cache";
import { DateLibrary } from "@library/variable/date";
import type { IPostTermParamCacheService } from "types/services/cache/postTerm.cache.service";
import type { IPostTermGetDetailedResultService } from "types/services/db/postTerm.service";

const KEY = "postTerm";
const getKey = (params: IPostTermParamCacheService, relate: boolean = false) => {
  let key = `${KEY}:typeId:${params.typeId}:postTypeId:${params.postTypeId}`;

  if (params.langId) key += `:langId:${params.langId}`;
  if (params.page) key += `:page:${params.page}`;
  if (params.count) key += `:count:${params.count}`;

  return !relate ? key : `${key}*`;
};
const get = async <T>(params: IPostTermParamCacheService) => {
  return RedisCache.get<T>(getKey(params));
};

const add = async (
  params: IPostTermParamCacheService,
  data: IPostTermGetDetailedResultService | IPostTermGetDetailedResultService[],
  expirationInSeconds: number = DateLibrary.convertDaysToSeconds(1),
) => {
  return RedisCache.set(getKey(params), data, expirationInSeconds);
};

const deleteMany = async (params: IPostTermParamCacheService) => {
  return RedisCache.deleteByPattern(getKey(params, true));
};

const deleteAll = async () => {
  return RedisCache.deleteByPattern(`${KEY}:*`);
};

export const PostTermCacheService = {
  get,
  add,
  deleteMany,
  deleteAll,
};
