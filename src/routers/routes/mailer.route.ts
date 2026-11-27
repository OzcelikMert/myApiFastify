import { MailerEndPoint } from "@constants/endPoints/mailer.endPoint";
import { MailerController } from "@controllers/mailer.controller";
import { MailerMiddleware } from "@middlewares/mailer.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { MailerSchema } from "@schemas/mailer.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const mailerRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new MailerEndPoint("");
  const router = new RouterUtil(fastify);
  router.post(endPoint.SEND, {
    middlewares: [RequestMiddleware.check(MailerSchema.post), MailerMiddleware.checkContactForm],
    controller: MailerController.send,
  });
  done();
};
