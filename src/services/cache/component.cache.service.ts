import { RedisCache } from "@library/redis/cache";
import { DateLibrary } from "@library/variable/date";
import type { IComponentParamCacheService } from "types/services/cache/component.cache.service";
import type { IComponentGetDetailedResultService } from "types/services/db/component.service";

const KEY = "component";

const getKey = (params: IComponentParamCacheService, relate: boolean = false) => {
  let key = KEY;

  if (params.langId) key += `:langId:${params.langId}`;
  if (params.typeId) key += `:typeId:${params.typeId}`;
  if (params._id) key += `:id:${params._id.join(",")}`;

  return !relate ? key : `${key}*`;
};

const get = async (params: IComponentParamCacheService) => {
  return RedisCache.get<IComponentGetDetailedResultService[]>(getKey(params));
};

const add = async (
  params: IComponentParamCacheService,
  data: IComponentGetDetailedResultService[],
  expirationInSeconds: number = DateLibrary.convertDaysToSeconds(1),
) => {
  return RedisCache.set(getKey(params), data, expirationInSeconds);
};

const deleteMany = async (params: IComponentParamCacheService) => {
  return RedisCache.deleteByPattern(getKey(params, true));
};

const deleteAll = async () => {
  return RedisCache.deleteByPattern(`${KEY}:*`);
};

export const ComponentCacheService = {
  get,
  add,
  deleteMany,
  deleteAll,
};
