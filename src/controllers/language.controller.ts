import fs from "node:fs";
import path from "node:path";
import { ApiResult } from "@library/api/result";
import { SecureUtil } from "@utils/secure.util";
import type {
  ILanguageGetDefaultSchema,
  ILanguageGetManySchema,
  ILanguageGetWithIdSchema,
  ILanguagePostSchema,
  ILanguagePutRankWithIdSchema,
  ILanguagePutWithIdSchema,
} from "@schemas/language.schema";
import { LanguageService } from "@services/db/language.service";
import { PathUtil } from "@utils/path.util";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { ILanguageModel } from "types/models/language.model";

const getWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<ILanguageModel | null>(req, reply, async (apiResult) => {
    const reqData = req as ILanguageGetWithIdSchema;

    apiResult.data = await LanguageService.get({
      ...reqData.params,
    });
  });
};

const getDefault = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<ILanguageModel | null>(req, reply, async (apiResult) => {
    const _reqData = req as ILanguageGetDefaultSchema;

    apiResult.data = await LanguageService.get({ isDefault: true });
  });
};

const getMany = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<ILanguageModel[]>(req, reply, async (apiResult) => {
    const reqData = req as ILanguageGetManySchema;

    apiResult.data = await LanguageService.getMany({
      ...reqData.query,
    });
  });
};

const getFlags = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<string[]>(req, reply, async (apiResult) => {
    apiResult.data = [];
    
    const fileType = [".jpg", ".png", ".webp", ".gif", ".jpeg"];
    await new Promise((resolve) => {
      fs.readdir(PathUtil.getUploadPaths().Flags, (_err, images) => {
        for (let i = 0; i < images.length; i++) {
          const image = images[i];
          if (fs.existsSync(path.resolve(PathUtil.getUploadPaths().Flags, image))) {
            if (fileType.includes(path.extname(image))) {
              apiResult.data?.push(image);
            }
          }
        }
        resolve(0);
      });
    });
  });
};

const add = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<ILanguageModel>(req, reply, async (apiResult) => {
    const reqData = req as ILanguagePostSchema;

    apiResult.data = await LanguageService.add({
      ...reqData.body,
      authorId: req.sessionAuth!.user!.userId.toString(),
      lastAuthorId: req.sessionAuth!.user!.userId.toString(),
    });
  });
};

const updateWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const reqData = req as ILanguagePutWithIdSchema;

    await LanguageService.update({
      ...reqData.params,
      ...reqData.body,
      lastAuthorId: req.sessionAuth!.user!.userId.toString(),
    });
  });
};

const updateRankWithId = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const reqData = req as ILanguagePutRankWithIdSchema;

    await LanguageService.updateRank({
      ...reqData.params,
      ...reqData.body,
    });
  });
};

export const LanguageController = {
  getWithId: getWithId,
  getDefault: getDefault,
  getMany: getMany,
  getFlags: getFlags,
  add: add,
  updateWithId: updateWithId,
  updateRankWithId: updateRankWithId,
};
