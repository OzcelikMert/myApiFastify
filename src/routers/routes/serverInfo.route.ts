import { ServerInfoEndPointPermission } from "@constants/endPointPermissions/serverInfo.endPoint.permission";
import { ServerInfoEndPoint } from "@constants/endPoints/serverInfo.endPoint";
import { ServerInfoController } from "@controllers/serverInfo.controller";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const serverInfoRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ServerInfoEndPoint("");
  fastify.get(
    endPoint.GET,
    {
      preHandler: [
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(ServerInfoEndPointPermission.GET),
      ],
    },
    SecureUtil.apiResponser(ServerInfoController.get),
  );
  done();
};
