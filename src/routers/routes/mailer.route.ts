import { MailerEndPoint } from "@constants/endPoints/mailer.endPoint";
import { MailerController } from "@controllers/mailer.controller";
import { MailerMiddleware } from "@middlewares/mailer.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { MailerSchema } from "@schemas/mailer.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const mailerRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new MailerEndPoint("");
  fastify.post(
    endPoint.SEND,
    {
      preHandler: [RequestMiddleware.check(MailerSchema.post), MailerMiddleware.checkContactForm],
    },
    SecureUtil.apiResponser(MailerController.send),
  );
  done();
};
