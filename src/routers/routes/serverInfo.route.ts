import { ServerInfoEndPointPermission } from "@constants/endPointPermissions/serverInfo.endPoint.permission";
import { ServerInfoEndPoint } from "@constants/endPoints/serverInfo.endPoint";
import { ServerInfoController } from "@controllers/serverInfo.controller";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const serverInfoRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ServerInfoEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(ServerInfoEndPointPermission.GET),
    ],
    controller: ServerInfoController.get,
  });
  done();
};
