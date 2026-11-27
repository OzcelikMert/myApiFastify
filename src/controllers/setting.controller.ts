import type {
  ISettingGetSchema,
  ISettingPutContactFormSchema,
  ISettingPutECommerceSchema,
  ISettingPutGeneralSchema,
  ISettingPutPathSchema,
  ISettingPutSEOSchema,
  ISettingPutSocialMediaSchema,
} from "@schemas/setting.schema";
import { SettingService } from "@services/db/setting.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { ISettingGetResultService } from "types/services/db/setting.service";

const get: IApiResponserMethod<ISettingGetResultService> = async (req, apiResult) => {
  const reqData = req as ISettingGetSchema;
  apiResult.data = await SettingService.get(
    {
      ...reqData.query,
    },
    false,
  );
};

const updateGeneral: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutGeneralSchema;
  await SettingService.updateGeneral(reqData.body);
};

const updateSEO: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutSEOSchema;
  await SettingService.updateSEO(reqData.body);
};

const updateContactForm: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutContactFormSchema;
  await SettingService.updateContactForm(reqData.body);
};

const updateSocialMedia: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutSocialMediaSchema;
  await SettingService.updateSocialMedia(reqData.body);
};

const updateECommerce: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutECommerceSchema;
  await SettingService.updateECommerce(reqData.body);
};

const updatePath: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutPathSchema;
  await SettingService.updatePath(reqData.body);
};

export const SettingController = {
  get: get,
  updateGeneral: updateGeneral,
  updateSEO: updateSEO,
  updateContactForm: updateContactForm,
  updateSocialMedia: updateSocialMedia,
  updateECommerce: updateECommerce,
  updatePath: updatePath,
};
