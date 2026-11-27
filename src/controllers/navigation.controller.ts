import type {
  INavigationDeleteManySchema,
  INavigationGetManySchema,
  INavigationGetWithIdSchema,
  INavigationPostSchema,
  INavigationPutRankWithIdSchema,
  INavigationPutStatusManySchema,
  INavigationPutWithIdSchema,
} from "@schemas/navigation.schema";
import { NavigationCacheService } from "@services/cache/navigation.cache.service";
import { NavigationService } from "@services/db/navigation.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import { NavigationCachePolicy } from "policies/cache/navigation.cache.policy";
import type { INavigationModel } from "types/models/navigation.model";
import type { INavigationGetDetailedResultService } from "types/services/db/navigation.service";

const getWithId: IApiResponserMethod<INavigationGetDetailedResultService | null> = async (
  req,
  apiResult,
) => {
  const reqData = req as INavigationGetWithIdSchema;
  apiResult.data = await NavigationService.getDetailed({
    ...reqData.params,
    ...reqData.query,
  });
};

const getMany: IApiResponserMethod<INavigationGetDetailedResultService[]> = async (
  req,
  apiResult,
) => {
  const reqData = req as INavigationGetManySchema;
  const isCachable = NavigationCachePolicy.getMany(req);
  if (isCachable) {
    apiResult.data = await NavigationCacheService.get(reqData.query);
  }
  if (apiResult.data == null) {
    apiResult.data = await NavigationService.getManyDetailed({
      ...reqData.query,
    });
    if (isCachable && apiResult.data.length > 0) {
      await NavigationCacheService.add(reqData.query, apiResult.data);
    }
  }
};

const add: IApiResponserMethod<INavigationModel> = async (req, apiResult) => {
  const reqData = req as INavigationPostSchema;
  apiResult.data = await NavigationService.add({
    ...reqData.body,
    authorId: req.sessionAuth!.user!.userId.toString(),
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await NavigationCacheService.deleteMany({});
};

const updateWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as INavigationPutWithIdSchema;
  await NavigationService.update({
    ...reqData.params,
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await NavigationCacheService.deleteMany({});
};

const updateRankWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as INavigationPutRankWithIdSchema;
  await NavigationService.updateRank({
    ...reqData.params,
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await NavigationCacheService.deleteMany({});
};

const updateStatusMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as INavigationPutStatusManySchema;
  await NavigationService.updateStatusMany({
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await NavigationCacheService.deleteMany({});
};

const deleteMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as INavigationDeleteManySchema;
  await NavigationService.deleteMany({
    ...reqData.body,
  });
  await NavigationCacheService.deleteMany({});
};

export const NavigationController = {
  getWithId: getWithId,
  getMany: getMany,
  add: add,
  updateWithId: updateWithId,
  updateRankWithId: updateRankWithId,
  updateStatusMany: updateStatusMany,
  deleteMany: deleteMany,
};
