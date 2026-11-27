import { SubscriberEndPointPermission } from "@constants/endPointPermissions/subscriber.endPoint.permission";
import { SubscriberEndPoint } from "@constants/endPoints/subscriber.endPoint";
import { SubscriberController } from "@controllers/subscriber.controller";
import { SubscribeMiddleware } from "@middlewares/subscriber.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SubscriberSchema } from "@schemas/subscriber.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const subscriberRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SubscriberEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [
      RequestMiddleware.check(SubscriberSchema.getMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SubscriberEndPointPermission.GET),
    ],
    controller: SubscriberController.getMany,
  });
  router.get(endPoint.GET_WITH_EMAIL, {
    middlewares: [RequestMiddleware.check(SubscriberSchema.getWithEmail)],
    controller: SubscriberController.getWithEmail,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(SubscriberSchema.getWithId), SessionAuthMiddleware.check],
    controller: SubscriberController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(SubscriberSchema.post),
      SubscribeMiddleware.checkWithEmail(true),
    ],
    controller: SubscriberController.add,
  });
  router.delete(endPoint.DELETE, {
    middlewares: [
      RequestMiddleware.check(SubscriberSchema.deleteMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SubscriberEndPointPermission.DELETE),
      SubscribeMiddleware.checkMany,
    ],
    controller: SubscriberController.deleteMany,
  });
  router.delete(endPoint.DELETE_WITH_EMAIL, {
    middlewares: [
      RequestMiddleware.check(SubscriberSchema.deleteWithEmail),
      SubscribeMiddleware.checkWithEmail(),
    ],
    controller: SubscriberController.deleteWithEmail,
  });
  router.delete(endPoint.DELETE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(SubscriberSchema.deleteWithId),
      SubscribeMiddleware.checkWithId,
    ],
    controller: SubscriberController.deleteWithId,
  });
  done();
};
