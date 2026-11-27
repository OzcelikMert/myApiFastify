import fs from "node:fs";
import path from "node:path";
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
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { ILanguageModel } from "types/models/language.model";

const getWithId: IApiResponserMethod<ILanguageModel | null> = async (req, apiResult) => {
  const reqData = req as ILanguageGetWithIdSchema;
  apiResult.data = await LanguageService.get({
    ...reqData.params,
  });
};

const getDefault: IApiResponserMethod<ILanguageModel | null> = async (req, apiResult) => {
  const _reqData = req as ILanguageGetDefaultSchema;
  apiResult.data = await LanguageService.get({ isDefault: true });
};

const getMany: IApiResponserMethod<ILanguageModel[]> = async (req, apiResult) => {
  const reqData = req as ILanguageGetManySchema;
  apiResult.data = await LanguageService.getMany({
    ...reqData.query,
  });
};

const getFlags: IApiResponserMethod<string[]> = async (req, apiResult) => {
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
};

const add: IApiResponserMethod<ILanguageModel> = async (req, apiResult) => {
  const reqData = req as ILanguagePostSchema;
  apiResult.data = await LanguageService.add({
    ...reqData.body,
    authorId: req.sessionAuth!.user!.userId.toString(),
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
};

const updateWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ILanguagePutWithIdSchema;
  await LanguageService.update({
    ...reqData.params,
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
};

const updateRankWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ILanguagePutRankWithIdSchema;
  await LanguageService.updateRank({
    ...reqData.params,
    ...reqData.body,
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
