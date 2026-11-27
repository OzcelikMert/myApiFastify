import { SettingEndPointPermission } from "@constants/endPointPermissions/setting.endPoint.permission";
import { SettingEndPoint } from "@constants/endPoints/setting.endPoint";
import { SettingController } from "@controllers/setting.controller";
import { SettingMiddleware } from "@middlewares/setting.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { SettingSchema } from "@schemas/setting.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const settingRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SettingEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(SettingSchema.get)] },
    SecureUtil.apiResponser(SettingController.get),
  );
  fastify.put(
    endPoint.UPDATE_GENERAL,
    {
      preHandler: [
        RequestMiddleware.check(SettingSchema.putGeneral),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SettingEndPointPermission.UPDATE_GENERAL),
        SettingMiddleware.checkPermissionForGeneral,
      ],
    },
    SecureUtil.apiResponser(SettingController.updateGeneral),
  );
  fastify.put(
    endPoint.UPDATE_SEO,
    {
      preHandler: [
        RequestMiddleware.check(SettingSchema.putSeo),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SettingEndPointPermission.UPDATE_SEO),
      ],
    },
    SecureUtil.apiResponser(SettingController.updateSEO),
  );
  fastify.put(
    endPoint.UPDATE_CONTACT_FORM,
    {
      preHandler: [
        RequestMiddleware.check(SettingSchema.putContactForm),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SettingEndPointPermission.UPDATE_CONTACT_FORM),
        SettingMiddleware.checkPermissionForContactForms,
      ],
    },
    SecureUtil.apiResponser(SettingController.updateContactForm),
  );
  fastify.put(
    endPoint.UPDATE_SOCIAL_MEDIA,
    {
      preHandler: [
        RequestMiddleware.check(SettingSchema.putSocialMedia),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SettingEndPointPermission.UPDATE_SOCIAL_MEDIA),
        SettingMiddleware.checkPermissionForSocialMedia,
      ],
    },
    SecureUtil.apiResponser(SettingController.updateSocialMedia),
  );
  fastify.put(
    endPoint.UPDATE_ECOMMERCE,
    {
      preHandler: [
        RequestMiddleware.check(SettingSchema.putECommerce),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SettingEndPointPermission.UPDATE_ECOMMERCE),
      ],
    },
    SecureUtil.apiResponser(SettingController.updateECommerce),
  );
  fastify.put(
    endPoint.UPDATE_PATH,
    {
      preHandler: [
        RequestMiddleware.check(SettingSchema.putPath),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(SettingEndPointPermission.UPDATE_PATH),
      ],
    },
    SecureUtil.apiResponser(SettingController.updatePath),
  );
  done();
};
