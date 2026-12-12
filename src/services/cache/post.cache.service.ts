import { RedisCache } from "@library/redis/cache";
import { DateLibrary } from "@library/variable/date";
import type { IPostParamCacheService } from "types/services/cache/post.cache.service";
import type {
  IPostGetDetailedResultService,
  IPostGetManyDetailedResultService,
} from "types/services/db/post.service";

const KEY = "post";
const getKey = (params: IPostParamCacheService, relate: boolean = false) => {
  let key = `${KEY}:typeId:${params.typeId}`;

  if (params.langId) key += `:langId:${params.langId}`;
  if (params.sortTypeId) key += `:sortTypeId:${params.sortTypeId}`;
  if (params.url) key += `:url:${params.url}`;
  if (params.count) key += `:count:${params.count}`;
  if (params.page) key += `:page:${params.page}`;

  return !relate ? key : `${key}*`;
};

const get = async <T>(params: IPostParamCacheService) => {
  return RedisCache.get<T>(getKey(params));
};

const add = async (
  params: IPostParamCacheService,
  data: IPostGetDetailedResultService | IPostGetManyDetailedResultService[],
  expirationInSeconds: number = DateLibrary.convertDaysToSeconds(1),
) => {
  return RedisCache.set(getKey(params), data, expirationInSeconds);
};

const deleteMany = async (params: IPostParamCacheService) => {
  return RedisCache.deleteByPattern(getKey(params, true));
};

const deleteAll = async () => {
  return RedisCache.deleteByPattern(`${KEY}:*`);
};

export const PostCacheService = {
  get,
  add,
  deleteMany,
  deleteAll,
};
