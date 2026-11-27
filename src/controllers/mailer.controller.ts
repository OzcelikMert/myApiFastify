import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { SecureUtil } from "@utils/secure.util";
import type { IMailerPostSchema } from "@schemas/mailer.schema";
import type { FastifyReply, FastifyRequest } from "fastify";
import * as NodeMailer from "nodemailer";

const send = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<
      { _id: string; response: string; contactFormId: string }[],
      any
    >(req, reply, async (apiResult) => {
    apiResult.data = [];

    const reqData = req as IMailerPostSchema;

    if (req.cachedAnyServiceResult) {
      const contactForm = req.cachedAnyServiceResult;

      try {
        const transporter = NodeMailer.createTransport({
          host: contactForm.host,
          port: contactForm.port,
          secure: contactForm.hasSSL,
          auth: {
            user: contactForm.email,
            pass: contactForm.password,
          },
          tls: {
            rejectUnauthorized: contactForm.hasSSL,
          },
        });

        if (await transporter.verify()) {
          const sendMail = await transporter.sendMail({
            from: contactForm.email,
            to: contactForm.targetEmail,
            subject: contactForm.name,
            html: reqData.body.message,
            replyTo: reqData.body.email,
          });

          apiResult.data?.push({
            _id: sendMail.messageId,
            response: sendMail.response,
            contactFormId: contactForm._id,
          });

          /*if(reqData.body.replyMessage) {
                        let sendMailReply = await transporter.sendMail({
                            from: contactForm.email,
                            to: reqData.body.email,
                            subject: contactForm.name,
                            html: reqData.body.replyMessage,
                            replyTo: reqData.body.email
                        });
                        apiResult.data?.push({
                            "_id": sendMailReply.messageId,
                            "response": sendMailReply.response
                        });
                    }*/
        } else {
          apiResult.status = false;
          apiResult.setStatusCode = ApiStatusCodes.unauthorized;
          apiResult.setErrorCode = ApiErrorCodes.incorrectData;
        }
      } catch (e: any) {
        apiResult.status = false;
        apiResult.setStatusCode = ApiStatusCodes.unauthorized;
        apiResult.setErrorCode = ApiErrorCodes.incorrectData;
        apiResult.customData = e;
      }
    } else {
      apiResult.status = false;
      apiResult.setStatusCode = ApiStatusCodes.notFound;
      apiResult.setErrorCode = ApiErrorCodes.notFound;
    }
  });
};

export const MailerController = {
  send: send,
};
