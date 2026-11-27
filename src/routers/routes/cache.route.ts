import { CacheEndPointPermission } from "@constants/endPointPermissions/cache.endPoint.permission";
import { CacheEndPoint } from "@constants/endPoints/cache.endPoint";
import { CacheController } from "@controllers/cache.controller";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const cacheRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new CacheEndPoint("");
  const router = new RouterUtil(fastify);
  router.delete(endPoint.DELETE_ALL, {
    middlewares: [
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(CacheEndPointPermission.DELETE),
    ],
    controller: CacheController.deleteAll,
  });
  done();
};
