import { PermissionId } from "@constants/permissions";
import { UserRoleId } from "@constants/userRoles";
import type { IEndPointPermission } from "types/constants/endPoint.permissions";

const get: IEndPointPermission = {
  permissionId: [PermissionId.SettingEdit],
  userRoleId: UserRoleId.Admin,
};

export const ServerInfoEndPointPermission = {
  GET: get,
};
