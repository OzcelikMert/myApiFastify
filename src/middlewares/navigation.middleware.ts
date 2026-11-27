import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { SecureUtil } from "@utils/secure.util";
import type {
  INavigationPutStatusManySchema,
  INavigationPutWithIdSchema,
} from "@schemas/navigation.schema";
import { NavigationService } from "@services/db/navigation.service";
import type { FastifyReply, FastifyRequest } from "fastify";

const checkWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as INavigationPutWithIdSchema;

    const serviceResult = await NavigationService.get({
      _id: reqData.params._id,
    });

    if (!serviceResult) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.notFound;
      apiResult.setStatusCode = ApiStatusCodes.notFound;
    } else {
      req.cachedAnyServiceResult = serviceResult;
    }

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

const checkMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as INavigationPutStatusManySchema;

    const serviceResult = await NavigationService.getMany({
      _id: reqData.body._id,
    });

    if (serviceResult.length === 0 || serviceResult.length !== reqData.body._id.length) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.notFound;
      apiResult.setStatusCode = ApiStatusCodes.notFound;
    } else {
      req.cachedAnyServiceResult = serviceResult;
    }

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

export const NavigationMiddleware = {
  checkWithId: checkWithId,
  checkMany: checkMany,
};
