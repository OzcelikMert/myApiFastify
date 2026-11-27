import { ApiResult } from "@library/api/result";
import { SecureUtil } from "@utils/secure.util";
import type {
  ISubscriberDeleteManySchema,
  ISubscriberDeleteWithEmailSchema,
  ISubscriberDeleteWithIdSchema,
  ISubscriberGetManySchema,
  ISubscriberGetWithEmailSchema,
  ISubscriberGetWithIdSchema,
  ISubscriberPostSchema,
} from "@schemas/subscriber.schema";
import { SubscriberService } from "@services/db/subscriber.service";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { ISubscriberModel } from "types/models/subscriber.model";

const getWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISubscriberModel>();

    const reqData = req as ISubscriberGetWithIdSchema;

    apiResult.data = await SubscriberService.get({
      ...reqData.params,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const getMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISubscriberModel[]>();

    const reqData = req as ISubscriberGetManySchema;

    apiResult.data = await SubscriberService.getMany({
      ...reqData.query,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const getWithEmail = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISubscriberModel>();

    const reqData = req as ISubscriberGetWithEmailSchema;

    apiResult.data = await SubscriberService.get({
      ...reqData.params,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const add = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISubscriberModel>();

    const reqData = req as ISubscriberPostSchema;

    apiResult.data = await SubscriberService.add({
      ...reqData.body,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const deleteWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ISubscriberDeleteWithIdSchema;

    await SubscriberService.delete({
      ...reqData.params,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const deleteWithEmail = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ISubscriberDeleteWithEmailSchema;

    await SubscriberService.delete({
      ...reqData.params,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const deleteMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as ISubscriberDeleteManySchema;

    await SubscriberService.deleteMany({
      ...reqData.body,
    });

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

export const SubscriberController = {
  getWithId: getWithId,
  getMany: getMany,
  getWithEmail: getWithEmail,
  add: add,
  deleteWithId: deleteWithId,
  deleteWithEmail: deleteWithEmail,
  deleteMany: deleteMany,
};
