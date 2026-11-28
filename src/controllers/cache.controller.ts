import { ComponentCacheService } from "@services/cache/component.cache.service";
import { NavigationCacheService } from "@services/cache/navigation.cache.service";
import { PostCacheService } from "@services/cache/post.cache.service";
import { PostTermCacheService } from "@services/cache/postTerm.cache.service";
import type { IApiResponserMethod } from "@utils/secure.util";

const deleteAll: IApiResponserMethod<boolean> = async (_req, apiResult) => {
  await PostCacheService.deleteAll();
  await PostTermCacheService.deleteAll();
  await ComponentCacheService.deleteAll();
  await NavigationCacheService.deleteAll();

  apiResult.data = true;
};

export const CacheController = {
  deleteAll,
};
