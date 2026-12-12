import { RedisCache } from "@library/redis/cache";
import { DateLibrary } from "@library/variable/date";
import type { INavigationParamCacheService } from "types/services/cache/navigation.cache.service";
import type { INavigationGetDetailedResultService } from "types/services/db/navigation.service";

const KEY = "navigation";
const getKey = (params: INavigationParamCacheService, relate: boolean = false) => {
  let key = KEY;

  if (params.langId) key += `:langId:${params.langId}`;
  if (params.isPrimary) key += `:primary`;
  if (params.isSecondary) key += `:secondary`;

  return !relate ? key : `${key}*`;
};

const get = async (params: INavigationParamCacheService) => {
  return RedisCache.get<INavigationGetDetailedResultService[]>(getKey(params));
};

const add = async (
  params: INavigationParamCacheService,
  data: INavigationGetDetailedResultService[],
  expirationInSeconds: number = DateLibrary.convertDaysToSeconds(1),
) => {
  return RedisCache.set(getKey(params), data, expirationInSeconds);
};

const deleteMany = async (params: INavigationParamCacheService) => {
  return RedisCache.deleteByPattern(getKey(params, true));
};

const deleteAll = async () => {
  return RedisCache.deleteByPattern(`${KEY}:*`);
};

export const NavigationCacheService = {
  get,
  add,
  deleteMany,
  deleteAll,
};
