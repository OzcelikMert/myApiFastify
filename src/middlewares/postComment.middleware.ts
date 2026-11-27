import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type {
  IPostCommentDeleteManySchema,
  IPostCommentPutWithIdSchema,
} from "@schemas/postComment.schema";
import { PostService } from "@services/db/post.service";
import { PostCommentService } from "@services/db/postComment.service";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { IPostCommentModel } from "types/models/postComment.model";

const checkWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostCommentPutWithIdSchema;
  const serviceResult = await PostCommentService.get({
    _id: reqData.params._id,
    postTypeId: reqData.body.postTypeId,
    postId: reqData.body.postId,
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
  const reqData = req as IPostCommentDeleteManySchema;
  const serviceResult = await PostCommentService.getMany({
    _id: reqData.body._id,
    postTypeId: reqData.body.postTypeId,
    postId: reqData.body.postId,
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
  const _reqData = req as IPostCommentPutWithIdSchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.Editor,
    )
  ) {
    const serviceResult = req.cachedAnyServiceResult as IPostCommentModel;

    if (serviceResult) {
      if (serviceResult.authorId.toString() !== req.sessionAuth?.user?.userId.toString()) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    }
  }
};

const checkIsAuthorWithIdForPost: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostCommentPutWithIdSchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.Editor,
    )
  ) {
    const serviceResult = await PostService.get({
      _id: reqData.body.postId,
      typeId: reqData.body.postTypeId,
    });

    if (serviceResult) {
      if (serviceResult.authorId.toString() !== req.sessionAuth?.user?.userId.toString()) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    }
  }
};

export const PostCommentMiddleware = {
  checkWithId: checkWithId,
  checkMany: checkMany,
  checkIsAuthorWithId: checkIsAuthorWithId,
  checkIsAuthorWithIdForPost: checkIsAuthorWithIdForPost,
};
