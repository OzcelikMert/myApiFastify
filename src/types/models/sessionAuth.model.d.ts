import { UserRoleId } from "@constants/userRoles";
import mongoose from "mongoose";

export interface ISessionAuthUserModel {
  userId: string | mongoose.Types.ObjectId;
  roleId: UserRoleId;
  username: string;
  email: string;
  name: string;
  url: string;
  image: string;
  ip: string;
  permissions: number[];
  createdAt?: Date;
  updatedAt?: Date;
  refreshedAt?: Date;
}

export interface ISessionAuthModel {
  _id?: string | mongoose.Types.ObjectId;
  user: ISessionAuthUserModel;
}
