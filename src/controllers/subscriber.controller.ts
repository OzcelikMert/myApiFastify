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
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { ISubscriberModel } from "types/models/subscriber.model";

const getWithId: IApiResponserMethod<ISubscriberModel> = async (req, apiResult) => {
  const reqData = req as ISubscriberGetWithIdSchema;
  apiResult.data = await SubscriberService.get({
    ...reqData.params,
  });
};

const getMany: IApiResponserMethod<ISubscriberModel[]> = async (req, apiResult) => {
  const reqData = req as ISubscriberGetManySchema;
  apiResult.data = await SubscriberService.getMany({
    ...reqData.query,
  });
};

const getWithEmail: IApiResponserMethod<ISubscriberModel> = async (req, apiResult) => {
  const reqData = req as ISubscriberGetWithEmailSchema;
  apiResult.data = await SubscriberService.get({
    ...reqData.params,
  });
};

const add: IApiResponserMethod<ISubscriberModel> = async (req, apiResult) => {
  const reqData = req as ISubscriberPostSchema;
  apiResult.data = await SubscriberService.add({
    ...reqData.body,
  });
};

const deleteWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISubscriberDeleteWithIdSchema;
  await SubscriberService.delete({
    ...reqData.params,
  });
};

const deleteWithEmail: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISubscriberDeleteWithEmailSchema;
  await SubscriberService.delete({
    ...reqData.params,
  });
};

const deleteMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISubscriberDeleteManySchema;
  await SubscriberService.deleteMany({
    ...reqData.body,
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
