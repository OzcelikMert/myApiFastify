import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type {
  ISubscriberDeleteManySchema,
  ISubscriberDeleteWithEmailSchema,
  ISubscriberDeleteWithIdSchema,
  ISubscriberPostSchema,
} from "@schemas/subscriber.schema";
import { SubscriberService } from "@services/db/subscriber.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";

const checkWithId: IApiResponserMethod = async (req, apiResult) => {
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
};

const checkMany: IApiResponserMethod = async (req, apiResult) => {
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
};

const checkWithEmail = (ifHasGetError: boolean = false): IApiResponserMethod => async (req, apiResult) => {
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
};

export const SubscribeMiddleware = {
  checkWithId: checkWithId,
  checkWithEmail: checkWithEmail,
  checkMany: checkMany,
};
