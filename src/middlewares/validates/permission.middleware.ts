import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import { IEndPointPermission, IEndPointPermissionFunc } from "types/constants/endPoint.permissions";
import type { IUserModel } from "types/models/user.model";

const check = (permission: IEndPointPermission | IEndPointPermissionFunc): IApiResponserMethod => async (req, apiResult) => {
  const permissionData = typeof permission === "function" ? permission(req) : permission;
  const user = req.cachedUserServiceResult as IUserModel;
  if (req.isAuthenticated && user) {
    if (
      !PermissionUtil.checkPermissionRoleRank(user.roleId, permissionData.userRoleId) ||
      !PermissionUtil.checkPermissionId(user.roleId, user.permissions, permissionData.permissionId)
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
};

const checkUserRole = (roleId: UserRoleId): IApiResponserMethod => async (req, apiResult) => {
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
};

export const PermissionMiddleware = {
  check: check,
  checkUserRole: checkUserRole,
};
