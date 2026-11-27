import { LanguageEndPointPermission } from "@constants/endPointPermissions/language.endPoint.permission";
import { LanguageEndPoint } from "@constants/endPoints/language.endPoint";
import { LanguageController } from "@controllers/language.controller";
import { LanguageMiddleware } from "@middlewares/language.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { LanguageSchema } from "@schemas/language.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const languageRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new LanguageEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(LanguageSchema.getMany)],
    controller: LanguageController.getMany,
  });
  router.get(endPoint.GET_DEFAULT, {
    middlewares: [RequestMiddleware.check(LanguageSchema.getDefault)],
    controller: LanguageController.getDefault,
  });
  router.get(endPoint.GET_FLAGS, {
    middlewares: [
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(LanguageEndPointPermission.GET_FLAGS),
    ],
    controller: LanguageController.getFlags,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(LanguageSchema.getWithId)],
    controller: LanguageController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(LanguageSchema.post),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(LanguageEndPointPermission.ADD),
    ],
    controller: LanguageController.add,
  });
  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(LanguageSchema.putRankWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(LanguageEndPointPermission.UPDATE),
      LanguageMiddleware.checkWithId,
    ],
    controller: LanguageController.updateRankWithId,
  });
  router.put(endPoint.UPDATE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(LanguageSchema.putWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(LanguageEndPointPermission.UPDATE),
      LanguageMiddleware.checkWithId,
      LanguageMiddleware.checkIsDefaultWithId,
    ],
    controller: LanguageController.updateWithId,
  });
  done();
};
