import { PermissionId } from "@constants/permissions";
import { StatusId } from "@constants/status";
import { UserRoleId } from "@constants/userRoles";
import mongoose from "mongoose";

export interface IUserModel {
  _id: string | mongoose.Types.ObjectId;
  roleId: UserRoleId;
  statusId: StatusId;
  authorId?: string | mongoose.Types.ObjectId;
  lastAuthorId?: string | mongoose.Types.ObjectId;
  name: string;
  username: string;
  email: string;
  image: string;
  url?: string;
  comment?: string;
  phone?: string;
  password: string;
  permissions: PermissionId[];
  banDateEnd?: Date;
  banComment?: string;
  facebook?: string;
  instagram?: string;
  twitter?: string;
}
