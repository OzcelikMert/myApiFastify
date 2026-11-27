import { StatusId } from "@constants/status";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { SecureUtil } from "@utils/secure.util";
import type { ILanguagePutWithIdSchema } from "@schemas/language.schema";
import { LanguageService } from "@services/db/language.service";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { ILanguageModel } from "types/models/language.model";

const checkWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ILanguagePutWithIdSchema;

    const serviceResult = await LanguageService.get({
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

const checkIsDefaultWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ILanguagePutWithIdSchema;

    const serviceResult = req.cachedAnyServiceResult as ILanguageModel;

    if (!serviceResult.isDefault && reqData.body.isDefault) {
      await LanguageService.updateIsDefaultMany({ isDefault: false });
    } else if (
      serviceResult.isDefault &&
      (!reqData.body.isDefault || reqData.body.statusId !== StatusId.Active)
    ) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.emptyValue;
      apiResult.setStatusCode = ApiStatusCodes.badRequest;
    }

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

export const LanguageMiddleware = {
  checkWithId: checkWithId,
  checkIsDefaultWithId: checkIsDefaultWithId,
};
