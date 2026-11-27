import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { LogService } from "@services/db/log.service";
import type { FastifyReply, FastifyRequest } from "fastify";

export type IApiResponserMethod<T = unknown, R extends FastifyRequest = FastifyRequest> = (
  req: R,
  apiResult: ApiResult<T>,
) => Promise<void> | void;

const execute = async <T, R extends FastifyRequest>(req: R, method: IApiResponserMethod<T, R>) => {
  const apiResult = new ApiResult<T>();

  try {
    await method(req, apiResult);
  } catch (error: unknown) {
    console.error(error);

    await LogService.add({
      url: req.originalUrl,
      ip: req.ip,
      method: req.method,
      message: error instanceof Error ? (error.stack ?? error.message) : String(error),
      params: JSON.stringify(req.params),
      query: JSON.stringify(req.query),
      body: JSON.stringify(req.body),
      ...(req.sessionAuth?.user?.userId ? { userId: req.sessionAuth.user.userId } : {}),
    });

    apiResult.setStatusCode = ApiStatusCodes.badRequest;
    apiResult.setErrorCode = ApiErrorCodes.incorrectData;
    apiResult.status = false;
    apiResult.message = "An error occurred while processing the request.";
  }
  return apiResult;
};

const apiController =
  <T, R extends FastifyRequest = FastifyRequest>(method: IApiResponserMethod<T, R>) =>
  async (req: R, reply: FastifyReply) => {
    const apiResult = await execute(req, method);

    return reply.status(apiResult.getStatusCode).send(apiResult);
  };

const apiMiddleware =
  <T, R extends FastifyRequest = FastifyRequest>(method: IApiResponserMethod<T, R>) =>
  async (req: R, reply: FastifyReply) => {
    const apiResult = await execute(req, method);

    if (!apiResult.status) {
      return reply.status(apiResult.getStatusCode).send(apiResult);
    }
  };

export const SecureUtil = {
  apiController,
  apiMiddleware,
};
