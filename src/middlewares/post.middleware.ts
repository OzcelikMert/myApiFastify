import { PostTypeId } from "@constants/postTypes";
import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type {
  IPostDeleteManySchema,
  IPostPutStatusManySchema,
  IPostPutWithIdSchema,
} from "@schemas/post.schema";
import { PostService } from "@services/db/post.service";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { ObjectId } from "mongoose";
import type { IPostModel } from "types/models/post.model";

const checkWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostPutWithIdSchema;
  const serviceResult = await PostService.get({
    _id: reqData.params._id,
    typeId: reqData.body.typeId,
  });
  if (!serviceResult) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.notFound;
    apiResult.setStatusCode = ApiStatusCodes.notFound;
  } else {
    req.cachedAnyServiceResult = serviceResult;
  }
};

const checkMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostDeleteManySchema;
  const serviceResult = await PostService.getMany({
    _id: reqData.body._id,
    typeId: [reqData.body.typeId],
  });
  if (serviceResult.length === 0 || serviceResult.length !== reqData.body._id.length) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.notFound;
    apiResult.setStatusCode = ApiStatusCodes.notFound;
  } else {
    req.cachedAnyServiceResult = serviceResult;
  }
};

const checkIsAuthorWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const _reqData = req as IPostPutWithIdSchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.Editor,
    )
  ) {
    const serviceResult = req.cachedAnyServiceResult as IPostModel;

    if (
      req.sessionAuth?.user?.userId.toString() !== serviceResult.authorId.toString() &&
      !(serviceResult.authors as ObjectId[])?.some(
        (author) => author.toString() === req.sessionAuth?.user?.userId.toString(),
      )
    ) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.noPerm;
      apiResult.setStatusCode = ApiStatusCodes.forbidden;
    }
  }
};

const checkIsAuthorMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const _reqData = req as IPostDeleteManySchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.Editor,
    )
  ) {
    const serviceResult = req.cachedAnyServiceResult as IPostModel[];

    for (const post of serviceResult) {
      if (post.authorId.toString() !== req.sessionAuth?.user?.userId.toString()) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
        break;
      }
    }
  }
};

const checkPermissionWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostPutWithIdSchema;
  const serviceResult = req.cachedAnyServiceResult as IPostModel;
  if (
    req.sessionAuth?.user?.userId.toString() !== serviceResult.authorId.toString() &&
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.Editor,
    )
  ) {
    const reqToCheck = {
      authors: reqData.body.authors,
      statusId: reqData.body.statusId,
    };

    const serviceToCheck = {
      authors: serviceResult.authors,
      statusId: serviceResult.statusId,
    };

    if (JSON.stringify(reqToCheck) !== JSON.stringify(serviceToCheck)) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.noPerm;
      apiResult.setStatusCode = ApiStatusCodes.forbidden;
    }
  }
};

const checkPermissionForPageWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostPutWithIdSchema;
  if (
    reqData.body.typeId === PostTypeId.Page &&
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.SuperAdmin,
    )
  ) {
    const serviceResult = req.cachedAnyServiceResult as IPostModel;

    const reqToCheck = {
      pageTypeId: reqData.body.pageTypeId,
      isNoIndex: reqData.body.isNoIndex,
      statusId: reqData.body.statusId,
    };

    const serviceToCheck = {
      pageTypeId: serviceResult.pageTypeId,
      isNoIndex: serviceResult.isNoIndex,
      statusId: serviceResult.statusId,
    };

    if (JSON.stringify(reqToCheck) !== JSON.stringify(serviceToCheck)) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.noPerm;
      apiResult.setStatusCode = ApiStatusCodes.forbidden;
    }
  }
};

const checkUserRoleForPage: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostPutStatusManySchema;
  if (
    reqData.body.typeId === PostTypeId.Page &&
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.SuperAdmin,
    )
  ) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.noPerm;
    apiResult.setStatusCode = ApiStatusCodes.forbidden;
  }
};

export const PostMiddleware = {
  checkWithId: checkWithId,
  checkMany: checkMany,
  checkIsAuthorWithId: checkIsAuthorWithId,
  checkIsAuthorMany: checkIsAuthorMany,
  checkPermissionWithId: checkPermissionWithId,
  checkPermissionForPageWithId: checkPermissionForPageWithId,
  checkUserRoleForPage: checkUserRoleForPage,
};
