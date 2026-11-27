import { PermissionId } from "@constants/permissions";
import { UserRoleId } from "@constants/userRoles";
import type { IEndPointPermission } from "types/constants/endPoint.permissions";

const get: IEndPointPermission = {
  permissionId: [PermissionId.SubscriberEdit],
  userRoleId: UserRoleId.Admin,
};

const remove: IEndPointPermission = {
  permissionId: [PermissionId.SubscriberEdit],
  userRoleId: UserRoleId.Admin,
};

export const SubscriberEndPointPermission = {
  GET: get,
  DELETE: remove,
};
