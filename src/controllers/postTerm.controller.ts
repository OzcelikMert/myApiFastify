import { UserRoleId } from "@constants/userRoles";
import type {
  IPostTermDeleteManySchema,
  IPostTermGetManySchema,
  IPostTermGetWithIdSchema,
  IPostTermGetWithURLSchema,
  IPostTermPostSchema,
  IPostTermPutRankWithIdSchema,
  IPostTermPutStatusManySchema,
  IPostTermPutViewWithIdSchema,
  IPostTermPutWithIdSchema,
} from "@schemas/postTerm.schema";
import { PostTermCacheService } from "@services/cache/postTerm.cache.service";
import { PostTermService } from "@services/db/postTerm.service";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import { PostTermCachePolicy } from "policies/cache/postTerm.cache.policy";
import type { IPostTermModel } from "types/models/postTerm.model";
import type { IPostTermGetDetailedResultService } from "types/services/db/postTerm.service";

const getWithId: IApiResponserMethod<IPostTermGetDetailedResultService> = async (
  req,
  apiResult,
) => {
  const reqData = req as IPostTermGetWithIdSchema;
  apiResult.data = await PostTermService.getDetailed({
    ...reqData.params,
    ...reqData.query,
    ...(!PermissionUtil.checkPermissionRoleRank(req.sessionAuth!.user!.roleId, UserRoleId.Editor)
      ? { authorId: req.sessionAuth?.user?.userId.toString() }
      : {}),
  });
};

const getMany: IApiResponserMethod<IPostTermGetDetailedResultService[]> = async (
  req,
  apiResult,
) => {
  const reqData = req as IPostTermGetManySchema;
  const isCachable = PostTermCachePolicy.getMany(req);
  if (isCachable) {
    apiResult.data = await PostTermCacheService.get<IPostTermGetDetailedResultService[]>({
      ...reqData.query,
      typeId: reqData.query.typeId![0],
    });
  }
  if (apiResult.data == null) {
    apiResult.data = await PostTermService.getManyDetailed({
      ...reqData.query,
      ...(req.isFromAdminPanel &&
      !PermissionUtil.checkPermissionRoleRank(req.sessionAuth!.user!.roleId, UserRoleId.Editor)
        ? { authorId: req.sessionAuth?.user?.userId.toString() }
        : {}),
    });
    if (isCachable && apiResult.data.length > 0) {
      await PostTermCacheService.add(
        { ...reqData.query, typeId: reqData.query.typeId![0] },
        apiResult.data,
      );
    }
  }
};

const getWithURL: IApiResponserMethod<IPostTermGetDetailedResultService> = async (
  req,
  apiResult,
) => {
  const reqData = req as IPostTermGetWithURLSchema;
  apiResult.data = await PostTermService.getDetailed({
    ...reqData.params,
    ...reqData.query,
  });
};

const add: IApiResponserMethod<IPostTermModel> = async (req, apiResult) => {
  const reqData = req as IPostTermPostSchema;
  apiResult.data = await PostTermService.add({
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
    authorId: req.sessionAuth!.user!.userId.toString(),
  });
  await PostTermCacheService.deleteMany(reqData.body);
};

const updateWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostTermPutWithIdSchema;
  await PostTermService.update({
    ...reqData.body,
    ...reqData.params,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await PostTermCacheService.deleteMany(reqData.body);
};

const updateRankWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostTermPutRankWithIdSchema;
  await PostTermService.updateRank({
    ...reqData.body,
    ...reqData.params,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await PostTermCacheService.deleteMany(reqData.body);
};

const updateViewWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostTermPutViewWithIdSchema;
  await PostTermService.updateView({
    ...reqData.params,
    ...reqData.body,
  });
};

const updateStatusMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostTermPutStatusManySchema;
  await PostTermService.updateStatusMany({
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
  await PostTermCacheService.deleteMany(reqData.body);
};

const deleteMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostTermDeleteManySchema;
  await PostTermService.deleteMany({
    ...reqData.body,
  });
  await PostTermCacheService.deleteMany(reqData.body);
};

export const PostTermController = {
  getWithId: getWithId,
  getMany: getMany,
  getWithURL: getWithURL,
  add: add,
  updateWithId: updateWithId,
  updateRankWithId: updateRankWithId,
  updateViewWithId: updateViewWithId,
  updateStatusMany: updateStatusMany,
  deleteMany: deleteMany,
};
