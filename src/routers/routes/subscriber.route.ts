import { SubscriberEndPointPermission } from "@constants/endPointPermissions/subscriber.endPoint.permission";
import { SubscriberEndPoint } from "@constants/endPoints/subscriber.endPoint";
import { SubscriberController } from "@controllers/subscriber.controller";
import { SubscribeMiddleware } from "@middlewares/subscriber.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SubscriberSchema } from "@schemas/subscriber.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const subscriberRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SubscriberEndPoint("");
  fastify.get(
    endPoint.GET,
    {
      preHandler: [
        RequestMiddleware.check(SubscriberSchema.getMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SubscriberEndPointPermission.GET),
      ],
    },
    SecureUtil.apiResponser(SubscriberController.getMany),
  );
  fastify.get(
    endPoint.GET_WITH_EMAIL,
    { preHandler: [RequestMiddleware.check(SubscriberSchema.getWithEmail)] },
    SecureUtil.apiResponser(SubscriberController.getWithEmail),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(SubscriberSchema.getWithId),
        SessionAuthMiddleware.check,
      ],
    },
    SecureUtil.apiResponser(SubscriberController.getWithId),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [
        RequestMiddleware.check(SubscriberSchema.post),
        SubscribeMiddleware.checkWithEmail(true),
      ],
    },
    SecureUtil.apiResponser(SubscriberController.add),
  );
  fastify.delete(
    endPoint.DELETE,
    {
      preHandler: [
        RequestMiddleware.check(SubscriberSchema.deleteMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SubscriberEndPointPermission.DELETE),
        SubscribeMiddleware.checkMany,
      ],
    },
    SecureUtil.apiResponser(SubscriberController.deleteMany),
  );
  fastify.delete(
    endPoint.DELETE_WITH_EMAIL,
    {
      preHandler: [
        RequestMiddleware.check(SubscriberSchema.deleteWithEmail),
        SubscribeMiddleware.checkWithEmail(),
      ],
    },
    SecureUtil.apiResponser(SubscriberController.deleteWithEmail),
  );
  fastify.delete(
    endPoint.DELETE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(SubscriberSchema.deleteWithId),
        SubscribeMiddleware.checkWithId,
      ],
    },
    SecureUtil.apiResponser(SubscriberController.deleteWithId),
  );
  done();
};
