import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { SecureUtil } from "@utils/secure.util";
import type {
  ISubscriberDeleteManySchema,
  ISubscriberDeleteWithEmailSchema,
  ISubscriberDeleteWithIdSchema,
  ISubscriberPostSchema,
} from "@schemas/subscriber.schema";
import { SubscriberService } from "@services/db/subscriber.service";
import type { FastifyReply, FastifyRequest } from "fastify";

const checkWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ISubscriberDeleteWithIdSchema;

    const serviceResult = await SubscriberService.get({
      ...reqData.params,
    });

    if (serviceResult) {
      req.cachedAnyServiceResult = serviceResult;
    } else {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.notFound;
      apiResult.setStatusCode = ApiStatusCodes.notFound;
    }

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

const checkMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ISubscriberDeleteManySchema;

    const serviceResult = await SubscriberService.getMany({
      _id: reqData.body._id,
    });

    if (serviceResult.length === 0 || serviceResult.length !== reqData.body._id.length) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.registeredData;
      apiResult.setStatusCode = ApiStatusCodes.conflict;
    } else {
      req.cachedAnyServiceResult = serviceResult;
    }

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

const checkWithEmail =
  (ifHasGetError?: true) => async (req: FastifyRequest, reply: FastifyReply) => {
    await SecureUtil.apiResponser(req, reply, async () => {
      const apiResult = new ApiResult();

      const reqData = req as ISubscriberPostSchema & ISubscriberDeleteWithEmailSchema;

      const serviceResult = await SubscriberService.get({
        ...reqData.body,
        ...reqData.params,
      });

      if ((ifHasGetError && serviceResult) || (!ifHasGetError && !serviceResult)) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.registeredData;
        apiResult.setStatusCode = ApiStatusCodes.conflict;
      }

      if (serviceResult) {
        req.cachedAnyServiceResult = serviceResult;
      }

      if (!apiResult.status) {
        await reply.status(apiResult.getStatusCode).send(apiResult);
      }
    });
  };

export const SubscribeMiddleware = {
  checkWithId: checkWithId,
  checkWithEmail: checkWithEmail,
  checkMany: checkMany,
};
