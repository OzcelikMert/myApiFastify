import { ApiResult } from "@library/api/result";
import { IApiResponserMethod, SecureUtil } from "@utils/secure.util";
import type {
  IComponentDeleteManySchema,
  IComponentGetManySchema,
  IComponentGetWithIdSchema,
  IComponentGetWithKeySchema,
  IComponentPostSchema,
  IComponentPutWithIdSchema,
} from "@schemas/component.schema";
import { ComponentCacheService } from "@services/cache/component.cache.service";
import { ComponentService } from "@services/db/component.service";
import type { FastifyReply, FastifyRequest } from "fastify";
import { ComponentCachePolicy } from "policies/cache/component.cache.policy";
import type { IComponentModel } from "types/models/component.model";
import type { IComponentGetDetailedResultService } from "types/services/db/component.service";

const getWithId: IApiResponserMethod<IComponentGetDetailedResultService | null> = async (
  req,
  apiResult,
) => {
  const reqData = req as IComponentGetWithIdSchema;

  apiResult.data = await ComponentService.getDetailed({
    ...reqData.params,
    ...reqData.query,
  });
};

const getWithKey = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<IComponentGetDetailedResultService>(
    req,
    reply,
    async (apiResult) => {
      const reqData = req as IComponentGetWithKeySchema;

      apiResult.data = await ComponentService.getDetailed({
        ...reqData.params,
        ...reqData.query,
      });
    },
  );
};

const getMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<IComponentGetDetailedResultService[]>(
    req,
    reply,
    async (apiResult) => {
      const reqData = req as IComponentGetManySchema;
      const isCachable = ComponentCachePolicy.getMany(req);

      if (isCachable) {
        apiResult.data = await ComponentCacheService.get(reqData.query);
        if (
          apiResult.data &&
          (apiResult.data.length === 0 ||
            (reqData.query._id && apiResult.data.length !== reqData.query._id.length))
        ) {
          apiResult.data = null;
        }
      }

      if (apiResult.data == null) {
        apiResult.data = await ComponentService.getManyDetailed({
          ...reqData.query,
        });
        if (isCachable && apiResult.data.length > 0) {
          await ComponentCacheService.add(reqData.query, apiResult.data);
        }
      }
    },
  );
};

const add = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<IComponentModel>(req, reply, async (apiResult) => {
    const reqData = req as IComponentPostSchema;

    apiResult.data = await ComponentService.add({
      ...reqData.body,
      authorId: req.sessionAuth!.user!.userId.toString(),
      lastAuthorId: req.sessionAuth!.user!.userId.toString(),
    });

    await ComponentCacheService.deleteMany({});
  });
};

const updateWithId = async (req: FastifyRequest) => {
  const reqData = req as IComponentPutWithIdSchema;

  await ComponentService.update({
    ...reqData.params,
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });

  await ComponentCacheService.deleteMany({ _id: [reqData.params._id] });
};

const deleteMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async (apiResult) => {
    const reqData = req as IComponentDeleteManySchema;

    await ComponentService.deleteMany({
      ...reqData.body,
    });

    await ComponentCacheService.deleteMany(reqData.body);
  });
};

export const ComponentController = {
  getWithId: getWithId,
  getWithKey: getWithKey,
  getMany: getMany,
  add: add,
  updateWithId: updateWithId,
  deleteMany: deleteMany,
};
