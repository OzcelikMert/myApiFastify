import { SettingEndPointPermission } from "@constants/endPointPermissions/setting.endPoint.permission";
import { SettingEndPoint } from "@constants/endPoints/setting.endPoint";
import { SettingController } from "@controllers/setting.controller";
import { SettingMiddleware } from "@middlewares/setting.middleware";
import { SettingSchema } from "@schemas/setting.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const settingRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SettingEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: SettingSchema.get,
    controller: SettingController.get,
  });

  router.put(endPoint.UPDATE_GENERAL, {
    auth: true,
    permission: SettingEndPointPermission.UPDATE_GENERAL,
    schema: SettingSchema.putGeneral,
    middlewares: [SettingMiddleware.checkPermissionForGeneral],
    controller: SettingController.updateGeneral,
  });

  router.put(endPoint.UPDATE_SEO, {
    auth: true,
    permission: SettingEndPointPermission.UPDATE_SEO,
    schema: SettingSchema.putSeo,
    controller: SettingController.updateSEO,
  });

  router.put(endPoint.UPDATE_CONTACT_FORM, {
    auth: true,
    permission: SettingEndPointPermission.UPDATE_CONTACT_FORM,
    schema: SettingSchema.putContactForm,
    middlewares: [SettingMiddleware.checkPermissionForContactForms],
    controller: SettingController.updateContactForm,
  });

  router.put(endPoint.UPDATE_SOCIAL_MEDIA, {
    auth: true,
    permission: SettingEndPointPermission.UPDATE_SOCIAL_MEDIA,
    schema: SettingSchema.putSocialMedia,
    middlewares: [SettingMiddleware.checkPermissionForSocialMedia],
    controller: SettingController.updateSocialMedia,
  });

  router.put(endPoint.UPDATE_ECOMMERCE, {
    auth: true,
    permission: SettingEndPointPermission.UPDATE_ECOMMERCE,
    schema: SettingSchema.putECommerce,
    controller: SettingController.updateECommerce,
  });

  router.put(endPoint.UPDATE_PATH, {
    auth: true,
    permission: SettingEndPointPermission.UPDATE_PATH,
    schema: SettingSchema.putPath,
    controller: SettingController.updatePath,
  });
  
  done();
};
