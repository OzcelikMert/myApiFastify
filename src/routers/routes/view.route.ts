import { ViewEndPoint } from "@constants/endPoints/view.endPoint";
import { ViewController } from "@controllers/view.controller";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const viewRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new ViewEndPoint("");
  fastify.get(
    endPoint.GET_NUMBER,
    { preHandler: [SessionAuthMiddleware.check] },
    SecureUtil.apiResponser(ViewController.getNumber),
  );
  fastify.get(
    endPoint.GET_STATISTICS,
    { preHandler: [SessionAuthMiddleware.check] },
    SecureUtil.apiResponser(ViewController.getStatistics),
  );
  fastify.get(
    endPoint.WEBSOCKET_VISITOR_COUNT,
    { websocket: true },
    SecureUtil.apiResponser(ViewController.webSocketLiveVisitorCount),
  );
  fastify.get(
    endPoint.WEBSOCKET_ONLINE_USERS,
    { websocket: true, preHandler: [SessionAuthMiddleware.check] },
    SecureUtil.apiResponser(ViewController.webSocketOnlineUsers),
  );
  done();
};
