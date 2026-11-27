import { Session } from "@fastify/secure-session";
import { IUserModel } from "./models/user.model";
import { ISessionAuth } from "./services/db/sessionAuth.service";

declare module "*.png";
declare module "*.svg";
declare module "*.jpeg";
declare module "*.jpg";

declare module "fastify" {
  export interface FastifyRequest {
    sessionAuth?: Session<ISessionAuth>;
    isFromAdminPanel: boolean;
    cachedAnyServiceResult?: any;
    cachedUserServiceResult?: IUserModel | null;
    isAuthenticated: boolean;
  }

  export interface FastifyReply {
    getResponseTime(): any;
  }
}
