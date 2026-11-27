import { NavigationEndPointPermission } from "@constants/endPointPermissions/navigation.endPoint.permission";
import { NavigationEndPoint } from "@constants/endPoints/navigation.endPoint";
import { NavigationController } from "@controllers/navigation.controller";
import { NavigationMiddleware } from "@middlewares/navigation.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { NavigationSchema } from "@schemas/navigation.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const navigationRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new NavigationEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(NavigationSchema.getMany)],
    controller: NavigationController.getMany,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(NavigationSchema.getWithId)],
    controller: NavigationController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(NavigationSchema.post),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(NavigationEndPointPermission.ADD),
    ],
    controller: NavigationController.add,
  });
  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(NavigationSchema.putRankWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(NavigationEndPointPermission.UPDATE),
      NavigationMiddleware.checkWithId,
    ],
    controller: NavigationController.updateRankWithId,
  });
  router.put(endPoint.UPDATE_STATUS, {
    middlewares: [
      RequestMiddleware.check(NavigationSchema.putStatusMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(NavigationEndPointPermission.UPDATE),
      NavigationMiddleware.checkMany,
    ],
    controller: NavigationController.updateStatusMany,
  });
  router.put(endPoint.UPDATE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(NavigationSchema.putWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(NavigationEndPointPermission.UPDATE),
      NavigationMiddleware.checkWithId,
    ],
    controller: NavigationController.updateWithId,
  });
  router.delete(endPoint.DELETE, {
    middlewares: [
      RequestMiddleware.check(NavigationSchema.deleteMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(NavigationEndPointPermission.DELETE),
      NavigationMiddleware.checkMany,
    ],
    controller: NavigationController.deleteMany,
  });
  done();
};
