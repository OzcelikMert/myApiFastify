import { CacheEndPointPermission } from "@constants/endPointPermissions/cache.endPoint.permission";
import { CacheEndPoint } from "@constants/endPoints/cache.endPoint";
import { CacheController } from "@controllers/cache.controller";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const cacheRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new CacheEndPoint("");
  const router = new RouterUtil(fastify);

  router.delete(endPoint.DELETE_ALL, {
    auth: true,
    permission: CacheEndPointPermission.DELETE,
    controller: CacheController.deleteAll,
  });

  done();
};
