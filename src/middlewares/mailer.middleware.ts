import { SettingProjectionKeys } from "@constants/settingProjections";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { MongoDBHelpers } from "@library/mongodb/helpers";
import { VariableLibrary } from "@library/variable";
import { ArrayLibrary } from "@library/variable/array";
import type { IMailerPostSchema } from "@schemas/mailer.schema";
import { SettingService } from "@services/db/setting.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";

const checkContactForm: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IMailerPostSchema;
  if (VariableLibrary.isEmpty(reqData.body._id) && VariableLibrary.isEmpty(reqData.body.key)) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.emptyValue;
    apiResult.setStatusCode = ApiStatusCodes.conflict;
  } else {
    const setting = await SettingService.get(
      { projection: SettingProjectionKeys.ContactForm },
      true,
    );
    if (setting) {
      const key = reqData.body._id ? "_id" : "key";
      const value = reqData.body._id
        ? MongoDBHelpers.convertToObjectId(reqData.body._id)
        : reqData.body.key;
      const contactForm = ArrayLibrary.findSingle(setting.contactForms, key, value);
      if (contactForm) {
        req.cachedAnyServiceResult = contactForm;
      } else {
        apiResult.status = false;
        apiResult.setErrorCode = ApiErrorCodes.notFound;
        apiResult.setStatusCode = ApiStatusCodes.notFound;
      }
    } else {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.notFound;
      apiResult.setStatusCode = ApiStatusCodes.conflict;
    }
  }
};

export const MailerMiddleware = {
  checkContactForm: checkContactForm,
};
