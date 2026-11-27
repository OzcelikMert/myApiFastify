import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { SecureUtil } from "@utils/secure.util";
import type { IUserPutPasswordSchema, IUserPutWithIdSchema } from "@schemas/user.schema";
import { UserService } from "@services/db/user.service";
import { PermissionUtil } from "@utils/permission.util";
import type { FastifyReply, FastifyRequest } from "fastify";
import { UserRoleId } from "@constants/userRoles";

const checkWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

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

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

const checkRoleRank = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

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

        if (PermissionUtil.checkPermissionRoleRank(userRoleId, sessionUser?.roleId || UserRoleId.User, false)) {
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

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

const checkRegisteredUsername = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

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

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

const checkPasswordWithSessionUsername = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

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

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

export const UserMiddleware = {
  checkWithId: checkWithId,
  checkRoleRank: checkRoleRank,
  checkRegisteredUsername: checkRegisteredUsername,
  checkPasswordWithSessionUsername: checkPasswordWithSessionUsername,
};
