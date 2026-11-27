import { ComponentEndPointPermission } from "@constants/endPointPermissions/component.endPoint.permission";
import { ComponentEndPoint } from "@constants/endPoints/component.endPoint";
import { ComponentController } from "@controllers/component.controller";
import { ComponentMiddleware } from "@middlewares/component.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { ComponentSchema } from "@schemas/component.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const componentRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ComponentEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(ComponentSchema.getMany)],
    controller: ComponentController.getMany,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(ComponentSchema.getWithId)],
    controller: ComponentController.getWithId,
  });
  router.get(endPoint.GET_WITH_KEY, {
    middlewares: [RequestMiddleware.check(ComponentSchema.getWithKey)],
    controller: ComponentController.getWithKey,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(ComponentSchema.post),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(ComponentEndPointPermission.ADD),
    ],
    controller: ComponentController.add,
  });
  router.put(endPoint.UPDATE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(ComponentSchema.putWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(ComponentEndPointPermission.UPDATE),
      ComponentMiddleware.checkWithId,
      ComponentMiddleware.checkPermissionWithId,
    ],
    controller: ComponentController.updateWithId,
  });
  router.delete(endPoint.DELETE, {
    middlewares: [
      RequestMiddleware.check(ComponentSchema.deleteMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(ComponentEndPointPermission.DELETE),
      ComponentMiddleware.checkMany,
    ],
    controller: ComponentController.deleteMany,
  });
  done();
};
