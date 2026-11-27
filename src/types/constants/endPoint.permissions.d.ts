import { PermissionId } from "@constants/permissions";
import { UserRoleId } from "@constants/userRoles";
import { FastifyRequest } from "fastify";

export interface IEndPointPermission {
  permissionId: PermissionId[];
  userRoleId: UserRoleId;
}

export type IEndPointPermissionFunc = (req: FastifyRequest) => IEndPointPermission;
