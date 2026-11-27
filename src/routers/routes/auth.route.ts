import { AuthEndPoint } from "@constants/endPoints/auth.endPoint";
import { AuthController } from "@controllers/auth.controller";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { AuthSchema } from "@schemas/auth.schema";
import { RouterUtil } from "@utils/router.util";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const authRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new AuthEndPoint("");
  const router = new RouterUtil(fastify);
  
  router.get(
    endPoint.GET,
    {
      middlewares: [SessionAuthMiddleware.check],
      controller: AuthController.getSession,
    }
  );
  router.post(
    endPoint.LOGIN,
    { 
      middlewares: [RequestMiddleware.check(AuthSchema.post)],
      controller: AuthController.login,
    },
  );
  router.delete(
    endPoint.LOGOUT,
    { 
      preHandler: [SessionAuthMiddleware.check],
      controller: AuthController.logOut,
    },
  );
  done();
};
