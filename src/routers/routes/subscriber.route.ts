import { SubscriberEndPointPermission } from "@constants/endPointPermissions/subscriber.endPoint.permission";
import { SubscriberEndPoint } from "@constants/endPoints/subscriber.endPoint";
import { SubscriberController } from "@controllers/subscriber.controller";
import { SubscribeMiddleware } from "@middlewares/subscriber.middleware";
import { SubscriberSchema } from "@schemas/subscriber.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const subscriberRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SubscriberEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    auth: true,
    permission: SubscriberEndPointPermission.GET,
    schema: SubscriberSchema.getMany,
    controller: SubscriberController.getMany,
  });

  router.get(endPoint.GET_WITH_EMAIL, {
    schema: SubscriberSchema.getWithEmail,
    controller: SubscriberController.getWithEmail,
  });

  router.get(endPoint.GET_WITH_ID, {
    auth: true,
    schema: SubscriberSchema.getWithId,
    controller: SubscriberController.getWithId,
  });

  router.post(endPoint.ADD, {
    schema: SubscriberSchema.post,
    middlewares: [SubscribeMiddleware.checkWithEmail(true)],
    controller: SubscriberController.add,
  });

  router.delete(endPoint.DELETE, {
    auth: true,
    permission: SubscriberEndPointPermission.DELETE,
    schema: SubscriberSchema.deleteMany,
    middlewares: [SubscribeMiddleware.checkMany],
    controller: SubscriberController.deleteMany,
  });

  router.delete(endPoint.DELETE_WITH_EMAIL, {
    schema: SubscriberSchema.deleteWithEmail,
    middlewares: [SubscribeMiddleware.checkWithEmail()],
    controller: SubscriberController.deleteWithEmail,
  });

  router.delete(endPoint.DELETE_WITH_ID, {
    schema: SubscriberSchema.deleteWithId,
    middlewares: [SubscribeMiddleware.checkWithId],
    controller: SubscriberController.deleteWithId,
  });

  done();
};
