import { ComponentEndPointPermission } from "@constants/endPointPermissions/component.endPoint.permission";
import { ComponentEndPoint } from "@constants/endPoints/component.endPoint";
import { ComponentController } from "@controllers/component.controller";
import { ComponentMiddleware } from "@middlewares/component.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { ComponentSchema } from "@schemas/component.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const componentRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ComponentEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(ComponentSchema.getMany)] },
    SecureUtil.apiResponser(ComponentController.getMany),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    { preHandler: [RequestMiddleware.check(ComponentSchema.getWithId)] },
    SecureUtil.apiResponser(ComponentController.getWithId),
  );
  fastify.get(
    endPoint.GET_WITH_KEY,
    { preHandler: [RequestMiddleware.check(ComponentSchema.getWithKey)] },
    SecureUtil.apiResponser(ComponentController.getWithKey),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [
        RequestMiddleware.check(ComponentSchema.post),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(ComponentEndPointPermission.ADD),
      ],
    },
    SecureUtil.apiResponser(ComponentController.add),
  );
  fastify.put(
    endPoint.UPDATE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(ComponentSchema.putWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(ComponentEndPointPermission.UPDATE),
        ComponentMiddleware.checkWithId,
        ComponentMiddleware.checkPermissionWithId,
      ],
    },
    SecureUtil.apiResponser(ComponentController.updateWithId),
  );
  fastify.delete(
    endPoint.DELETE,
    {
      preHandler: [
        RequestMiddleware.check(ComponentSchema.deleteMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(ComponentEndPointPermission.DELETE),
        ComponentMiddleware.checkMany,
      ],
    },
    SecureUtil.apiResponser(ComponentController.deleteMany),
  );
  done();
};
