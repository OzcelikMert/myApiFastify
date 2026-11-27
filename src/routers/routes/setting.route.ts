import { SettingEndPointPermission } from "@constants/endPointPermissions/setting.endPoint.permission";
import { SettingEndPoint } from "@constants/endPoints/setting.endPoint";
import { SettingController } from "@controllers/setting.controller";
import { SettingMiddleware } from "@middlewares/setting.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SettingSchema } from "@schemas/setting.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const settingRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SettingEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(SettingSchema.get)],
    controller: SettingController.get,
  });
  router.put(endPoint.UPDATE_GENERAL, {
    middlewares: [
      RequestMiddleware.check(SettingSchema.putGeneral),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SettingEndPointPermission.UPDATE_GENERAL),
      SettingMiddleware.checkPermissionForGeneral,
    ],
    controller: SettingController.updateGeneral,
  });
  router.put(endPoint.UPDATE_SEO, {
    middlewares: [
      RequestMiddleware.check(SettingSchema.putSeo),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SettingEndPointPermission.UPDATE_SEO),
    ],
    controller: SettingController.updateSEO,
  });
  router.put(endPoint.UPDATE_CONTACT_FORM, {
    middlewares: [
      RequestMiddleware.check(SettingSchema.putContactForm),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SettingEndPointPermission.UPDATE_CONTACT_FORM),
      SettingMiddleware.checkPermissionForContactForms,
    ],
    controller: SettingController.updateContactForm,
  });
  router.put(endPoint.UPDATE_SOCIAL_MEDIA, {
    middlewares: [
      RequestMiddleware.check(SettingSchema.putSocialMedia),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SettingEndPointPermission.UPDATE_SOCIAL_MEDIA),
      SettingMiddleware.checkPermissionForSocialMedia,
    ],
    controller: SettingController.updateSocialMedia,
  });
  router.put(endPoint.UPDATE_ECOMMERCE, {
    middlewares: [
      RequestMiddleware.check(SettingSchema.putECommerce),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SettingEndPointPermission.UPDATE_ECOMMERCE),
    ],
    controller: SettingController.updateECommerce,
  });
  router.put(endPoint.UPDATE_PATH, {
    middlewares: [
      RequestMiddleware.check(SettingSchema.putPath),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(SettingEndPointPermission.UPDATE_PATH),
    ],
    controller: SettingController.updatePath,
  });
  done();
};
