import { CacheEndPointPermission } from "@constants/endPointPermissions/cache.endPoint.permission";
import { CacheEndPoint } from "@constants/endPoints/cache.endPoint";
import { CacheController } from "@controllers/cache.controller";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const cacheRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new CacheEndPoint("");
  fastify.delete(
    endPoint.DELETE_ALL,
    {
      preHandler: [
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(CacheEndPointPermission.DELETE),
      ],
    },
    SecureUtil.apiResponser(CacheController.deleteAll),
  );
  done();
};

