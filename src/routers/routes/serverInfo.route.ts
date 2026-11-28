import { ServerInfoEndPointPermission } from "@constants/endPointPermissions/serverInfo.endPoint.permission";
import { ServerInfoEndPoint } from "@constants/endPoints/serverInfo.endPoint";
import { ServerInfoController } from "@controllers/serverInfo.controller";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const serverInfoRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ServerInfoEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    auth: true,
    permission: ServerInfoEndPointPermission.GET,
    controller: ServerInfoController.get,
  });
  
  done();
};
