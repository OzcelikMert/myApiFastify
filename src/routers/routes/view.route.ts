import { ViewEndPoint } from "@constants/endPoints/view.endPoint";
import { ViewController } from "@controllers/view.controller";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { RouterUtil } from "@utils/router.util";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const viewRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ViewEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET_NUMBER, {
    middlewares: [SessionAuthMiddleware.check],
    controller: ViewController.getNumber,
  });
  router.get(endPoint.GET_STATISTICS, {
    middlewares: [SessionAuthMiddleware.check],
    controller: ViewController.getStatistics,
  });
  fastify.get(
    endPoint.WEBSOCKET_VISITOR_COUNT,
    { websocket: true },
    ViewController.webSocketLiveVisitorCount,
  );
  fastify.get(
    endPoint.WEBSOCKET_ONLINE_USERS,
    { websocket: true, preHandler: [SecureUtil.apiMiddleware(SessionAuthMiddleware.check)] },
    ViewController.webSocketOnlineUsers,
  );
  done();
};
