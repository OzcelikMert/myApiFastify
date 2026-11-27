import type { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { SecureUtil } from "@utils/secure.util";
import { PermissionUtil } from "@utils/permission.util";
import type { FastifyReply, FastifyRequest } from "fastify";
import type {
  IEndPointPermission,
  IEndPointPermissionFunc,
} from "types/constants/endPoint.permissions";
import type { IUserModel } from "types/models/user.model";

const check =
  (permission: IEndPointPermission | IEndPointPermissionFunc) =>
  async (req: FastifyRequest, reply: FastifyReply) => {
    await SecureUtil.apiResponser(req, reply, async () => {
      const apiResult = new ApiResult();

      const permissionData = typeof permission === "function" ? permission(req) : permission;

      const user = req.cachedUserServiceResult as IUserModel;

      if (req.isAuthenticated && user) {
        if (
          !PermissionUtil.checkPermissionRoleRank(user.roleId, permissionData.userRoleId) ||
          !PermissionUtil.checkPermissionId(
            user.roleId,
            user.permissions,
            permissionData.permissionId,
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

      if (!apiResult.status) {
        await reply.status(apiResult.getStatusCode).send(apiResult);
      }
    });
  };

const checkUserRole = (roleId: UserRoleId) => async (req: FastifyRequest, res: FastifyReply) => {
  await SecureUtil.apiResponser(req, res, async () => {
    const apiResult = new ApiResult();

    if (req.isAuthenticated && req.sessionAuth?.user) {
      const user = req.cachedUserServiceResult as IUserModel;
      if (!PermissionUtil.checkPermissionRoleRank(user.roleId, roleId)) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    } else {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.notLoggedIn;
      apiResult.setStatusCode = ApiStatusCodes.unauthorized;
    }

    if (!apiResult.status) {
      res.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

export const PermissionMiddleware = {
  check: check,
  checkUserRole: checkUserRole,
};
