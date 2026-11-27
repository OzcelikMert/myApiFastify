import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type { IUserPutPasswordSchema, IUserPutWithIdSchema } from "@schemas/user.schema";
import { UserService } from "@services/db/user.service";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";

const checkWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IUserPutWithIdSchema;
  const serviceResult = await UserService.get({
    _id: reqData.params._id,
  });
  if (!serviceResult) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.notFound;
    apiResult.setStatusCode = ApiStatusCodes.notFound;
  } else {
    req.cachedAnyServiceResult = serviceResult;
  }
};

const checkRoleRank: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IUserPutWithIdSchema;
  let userRoleId = 0;
  if (reqData.body.roleId) {
    userRoleId = reqData.body.roleId;
  } else if (reqData.params._id) {
    const user = await UserService.get({
      _id: reqData.params._id,
    });
    if (user) {
      userRoleId = user.roleId;
    }
  }
  if (userRoleId > 0) {
    if (req.sessionAuth?.user) {
      const sessionUser = await UserService.get({
        _id: req.sessionAuth.user.userId.toString(),
      });

      if (
        PermissionUtil.checkPermissionRoleRank(
          userRoleId,
          sessionUser?.roleId || UserRoleId.User,
          false,
        )
      ) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    } else {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.notLoggedIn;
      apiResult.setStatusCode = ApiStatusCodes.unauthorized;
    }
  } else {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.incorrectData;
    apiResult.setStatusCode = ApiStatusCodes.badRequest;
  }
};

const checkRegisteredUsername: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IUserPutWithIdSchema;
  if (reqData.body.username) {
    const serviceResult = await UserService.get({
      username: reqData.body.username,
      ignoreUserId: reqData.params._id ? [reqData.params._id] : undefined,
    });

    if (serviceResult) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.registeredData;
      apiResult.setStatusCode = ApiStatusCodes.conflict;
    }
  }
};

const checkPasswordWithSessionUsername: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IUserPutPasswordSchema;
  const serviceResult = await UserService.get({
    username: req.sessionAuth?.user?.username,
    password: reqData.body.password,
  });
  if (!serviceResult) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.notFound;
    apiResult.setStatusCode = ApiStatusCodes.notFound;
  }
};

export const UserMiddleware = {
  checkWithId: checkWithId,
  checkRoleRank: checkRoleRank,
  checkRegisteredUsername: checkRegisteredUsername,
  checkPasswordWithSessionUsername: checkPasswordWithSessionUsername,
};
