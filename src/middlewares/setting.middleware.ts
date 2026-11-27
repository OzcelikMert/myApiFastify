import { SettingProjectionKeys } from "@constants/settingProjections";
import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type {
  ISettingPutContactFormSchema,
  ISettingPutGeneralSchema,
  ISettingPutSocialMediaSchema,
} from "@schemas/setting.schema";
import { SettingService } from "@services/db/setting.service";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";

const check: IApiResponserMethod<unknown> = async (req, apiResult) => {};

const checkPermissionForGeneral: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutGeneralSchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.SuperAdmin,
    )
  ) {
    const serviceResult = await SettingService.get({
      projection: SettingProjectionKeys.General,
    });

    if (serviceResult) {
      const reqToCheck = {
        head: reqData.body.head ?? "",
        script: reqData.body.script ?? "",
      };

      const serviceToCheck = {
        head: serviceResult.head ?? "",
        script: serviceResult.script ?? "",
      };

      if (JSON.stringify(reqToCheck) !== JSON.stringify(serviceToCheck)) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    }
  }
};

const checkPermissionForSocialMedia: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutSocialMediaSchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.SuperAdmin,
    )
  ) {
    const serviceResult = await SettingService.get({
      projection: SettingProjectionKeys.SocialMedia,
    });

    if (serviceResult) {
      const reqToCheck = reqData.body.socialMedia.map((item) => ({
        _id: item._id,
        key: item.key,
        title: item.title,
      }));

      const serviceToCheck = serviceResult.socialMedia.map((item) => ({
        _id: item._id,
        key: item.key,
        title: item.title,
      }));

      if (JSON.stringify(reqToCheck) !== JSON.stringify(serviceToCheck)) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    }
  }
};

const checkPermissionForContactForms: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as ISettingPutContactFormSchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.SuperAdmin,
    )
  ) {
    const serviceResult = await SettingService.get({
      projection: SettingProjectionKeys.ContactForm,
    });

    if (serviceResult) {
      const reqToCheck = reqData.body.contactForms.map((item) => ({
        _id: item._id,
        key: item.key,
      }));

      const serviceToCheck = serviceResult.contactForms.map((item) => ({
        _id: item._id,
        key: item.key,
      }));

      if (JSON.stringify(reqToCheck) !== JSON.stringify(serviceToCheck)) {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.noPerm;
        apiResult.setStatusCode = ApiStatusCodes.forbidden;
      }
    }
  }
};

export const SettingMiddleware = {
  check: check,
  checkPermissionForSocialMedia: checkPermissionForSocialMedia,
  checkPermissionForContactForms: checkPermissionForContactForms,
  checkPermissionForGeneral: checkPermissionForGeneral,
};
