import { PostEndPointPermission } from "@constants/endPointPermissions/post.endPoint.permission";
import { EndPoints } from "@constants/endPoints";
import { type PermissionId, permissions } from "@constants/permissions";
import { PostTypeId } from "@constants/postTypes";
import { UserRoleId, userRoles } from "@constants/userRoles";
import { ArrayLibrary } from "@library/variable/array";
import type { FastifyRequest } from "fastify";
import type { IEndPointPermission } from "types/constants/endPoint.permissions";

const getPermissionKeyPrefix = (method: string) => {
  let prefix = "";

  switch (method) {
    case "GET":
      prefix = "GET_";
      break;
    case "POST":
      prefix = "ADD_";
      break;
    case "PUT":
      prefix = "UPDATE_";
      break;
    case "DELETE":
      prefix = "DELETE_";
      break;
  }

  return prefix;
};

const getPostPermission =
  (forceMethod?: "POST" | "PUT" | "DELETE" | "GET") =>
  (req: FastifyRequest): IEndPointPermission => {
    const reqData = req as any;
    const path = req.originalUrl.replace(`/api`, "");
    let method = forceMethod ?? req.method;
    method = method.toUpperCase();
    const typeIdKey = path.startsWith(EndPoints.POST_TERM) ? "postTypeId" : "typeId";
    const typeId: PostTypeId = reqData.query[typeIdKey] ?? reqData.body[typeIdKey] ?? 0;
    const permissionKeyPrefix = getPermissionKeyPrefix(method);
    const postTypeIdKey =
      Object.keys(PostTypeId).find(
        (key) => PostTypeId[key as keyof typeof PostTypeId] === typeId,
      ) ?? "";

    return (
      (PostEndPointPermission as any)[`${permissionKeyPrefix}${postTypeIdKey.toUpperCase()}`] ?? {
        permissionId: [],
        userRoleId: 0,
      }
    );
  };

const checkPermissionRoleRank = (
  targetRoleId: UserRoleId,
  minRoleId: UserRoleId,
  checkAlsoEqual: boolean = true,
) => {
  const userRole = ArrayLibrary.findSingle(userRoles, "id", targetRoleId);
  const minRole = ArrayLibrary.findSingle(userRoles, "id", minRoleId);

  return (
    (userRole &&
      minRole &&
      ((!checkAlsoEqual && userRole.rank > minRole.rank) ||
        (checkAlsoEqual && userRole.rank >= minRole.rank))) ||
    targetRoleId === UserRoleId.SuperAdmin
  );
};

const checkPermissionId = (
  targetRoleId: UserRoleId,
  targetPermissionId: PermissionId[],
  minPermissionId: PermissionId[],
) => {
  return (
    targetRoleId === UserRoleId.SuperAdmin ||
    minPermissionId.some((permissionId) => {
      const foundPermission = ArrayLibrary.findSingle(permissions, "id", permissionId);
      if (foundPermission) {
        return (
          checkPermissionRoleRank(targetRoleId, foundPermission.minUserRoleId) &&
          targetPermissionId.some((userPermissionId) => permissionId === userPermissionId)
        );
      }
      return false;
    })
  );
};

const filterPermissionId = (targetRoleId: UserRoleId, targetPermissionId: PermissionId[]) => {
  return targetPermissionId.filter((userPermissionId) => {
    const foundPermission = ArrayLibrary.findSingle(permissions, "id", userPermissionId);
    if (foundPermission) {
      return (
        targetRoleId === UserRoleId.SuperAdmin ||
        checkPermissionRoleRank(targetRoleId, foundPermission.minUserRoleId)
      );
    }
    return false;
  });
};

export const PermissionUtil = {
  getPostPermission: getPostPermission,
  checkPermissionRoleRank: checkPermissionRoleRank,
  checkPermissionId: checkPermissionId,
  filterPermissionId: filterPermissionId,
};
