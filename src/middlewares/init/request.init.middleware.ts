import { StatusId } from "@constants/status";
import { UserService } from "@services/db/user.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";

const set: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const requestURL = req.headers.origin || "";
  req.isAuthenticated = false;
  req.cachedUserServiceResult = null;
  req.cachedAnyServiceResult = null;
  req.isFromAdminPanel = requestURL.includes("admin.") || requestURL.includes("localhost:3001");
  if (req.isFromAdminPanel) {
    if (req.sessionAuth?.user) {
      const serviceResult = await UserService.get({
        _id: req.sessionAuth.user.userId.toString(),
        statusId: StatusId.Active,
      });
      if (serviceResult) {
        req.cachedUserServiceResult = serviceResult;
        req.isAuthenticated = true;
      }
    }
  }
};

export const RequestInitMiddleware = {
  set: set,
};
