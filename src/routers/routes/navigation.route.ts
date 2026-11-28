import { NavigationEndPointPermission } from "@constants/endPointPermissions/navigation.endPoint.permission";
import { NavigationEndPoint } from "@constants/endPoints/navigation.endPoint";
import { NavigationController } from "@controllers/navigation.controller";
import { NavigationMiddleware } from "@middlewares/navigation.middleware";
import { NavigationSchema } from "@schemas/navigation.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const navigationRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new NavigationEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: NavigationSchema.getMany,
    controller: NavigationController.getMany,
  });

  router.get(endPoint.GET_WITH_ID, {
    schema: NavigationSchema.getWithId,
    controller: NavigationController.getWithId,
  });

  router.post(endPoint.ADD, {
    auth: true,
    permission: NavigationEndPointPermission.ADD,
    schema: NavigationSchema.post,
    controller: NavigationController.add,
  });

  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    auth: true,
    permission: NavigationEndPointPermission.UPDATE,
    schema: NavigationSchema.putRankWithId,
    middlewares: [NavigationMiddleware.checkWithId],
    controller: NavigationController.updateRankWithId,
  });

  router.put(endPoint.UPDATE_STATUS, {
    auth: true,
    permission: NavigationEndPointPermission.UPDATE,
    schema: NavigationSchema.putStatusMany,
    middlewares: [NavigationMiddleware.checkMany],
    controller: NavigationController.updateStatusMany,
  });

  router.put(endPoint.UPDATE_WITH_ID, {
    auth: true,
    permission: NavigationEndPointPermission.UPDATE,
    schema: NavigationSchema.putWithId,
    middlewares: [NavigationMiddleware.checkWithId],
    controller: NavigationController.updateWithId,
  });

  router.delete(endPoint.DELETE, {
    auth: true,
    permission: NavigationEndPointPermission.DELETE,
    schema: NavigationSchema.deleteMany,
    middlewares: [NavigationMiddleware.checkMany],
    controller: NavigationController.deleteMany,
  });
  
  done();
};
