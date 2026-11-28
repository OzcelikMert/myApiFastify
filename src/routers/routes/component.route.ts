import { ComponentEndPointPermission } from "@constants/endPointPermissions/component.endPoint.permission";
import { ComponentEndPoint } from "@constants/endPoints/component.endPoint";
import { ComponentController } from "@controllers/component.controller";
import { ComponentMiddleware } from "@middlewares/component.middleware";
import { ComponentSchema } from "@schemas/component.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const componentRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ComponentEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: ComponentSchema.getMany,
    controller: ComponentController.getMany,
  });

  router.get(endPoint.GET_WITH_ID, {
    schema: ComponentSchema.getWithId,
    controller: ComponentController.getWithId,
  });

  router.get(endPoint.GET_WITH_KEY, {
    schema: ComponentSchema.getWithKey,
    controller: ComponentController.getWithKey,
  });

  router.post(endPoint.ADD, {
    auth: true,
    permission: ComponentEndPointPermission.ADD,
    schema: ComponentSchema.post,
    controller: ComponentController.add,
  });

  router.put(endPoint.UPDATE_WITH_ID, {
    auth: true,
    permission: ComponentEndPointPermission.UPDATE,
    schema: ComponentSchema.putWithId,
    middlewares: [ComponentMiddleware.checkWithId, ComponentMiddleware.checkPermissionWithId],
    controller: ComponentController.updateWithId,
  });

  router.delete(endPoint.DELETE, {
    auth: true,
    permission: ComponentEndPointPermission.DELETE,
    schema: ComponentSchema.deleteMany,
    middlewares: [ComponentMiddleware.checkMany],
    controller: ComponentController.deleteMany,
  });

  done();
};
