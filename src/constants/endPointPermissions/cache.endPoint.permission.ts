import { UserRoleId } from "@constants/userRoles";
import type { IEndPointPermission } from "types/constants/endPoint.permissions";

const remove: IEndPointPermission = {
  permissionId: [],
  userRoleId: UserRoleId.Admin,
};

export const CacheEndPointPermission = {
  DELETE: remove,
};
