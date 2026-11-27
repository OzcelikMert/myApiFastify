import { NavigationEndPointPermission } from "@constants/endPointPermissions/navigation.endPoint.permission";
import { NavigationEndPoint } from "@constants/endPoints/navigation.endPoint";
import { NavigationController } from "@controllers/navigation.controller";
import { NavigationMiddleware } from "@middlewares/navigation.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { NavigationSchema } from "@schemas/navigation.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const navigationRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new NavigationEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(NavigationSchema.getMany)] },
    SecureUtil.apiResponser(NavigationController.getMany),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    { preHandler: [RequestMiddleware.check(NavigationSchema.getWithId)] },
    SecureUtil.apiResponser(NavigationController.getWithId),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [
        RequestMiddleware.check(NavigationSchema.post),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(NavigationEndPointPermission.ADD),
      ],
    },
    SecureUtil.apiResponser(NavigationController.add),
  );
  fastify.put(
    endPoint.UPDATE_RANK_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(NavigationSchema.putRankWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(NavigationEndPointPermission.UPDATE),
        NavigationMiddleware.checkWithId,
      ],
    },
    SecureUtil.apiResponser(NavigationController.updateRankWithId),
  );
  fastify.put(
    endPoint.UPDATE_STATUS,
    {
      preHandler: [
        RequestMiddleware.check(NavigationSchema.putStatusMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(NavigationEndPointPermission.UPDATE),
        NavigationMiddleware.checkMany,
      ],
    },
    SecureUtil.apiResponser(NavigationController.updateStatusMany),
  );
  fastify.put(
    endPoint.UPDATE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(NavigationSchema.putWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(NavigationEndPointPermission.UPDATE),
        NavigationMiddleware.checkWithId,
      ],
    },
    SecureUtil.apiResponser(NavigationController.updateWithId),
  );
  fastify.delete(
    endPoint.DELETE,
    {
      preHandler: [
        RequestMiddleware.check(NavigationSchema.deleteMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(NavigationEndPointPermission.DELETE),
        NavigationMiddleware.checkMany,
      ],
    },
    SecureUtil.apiResponser(NavigationController.deleteMany),
  );
  done();
};
