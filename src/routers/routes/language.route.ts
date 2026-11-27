import { LanguageEndPointPermission } from "@constants/endPointPermissions/language.endPoint.permission";
import { LanguageEndPoint } from "@constants/endPoints/language.endPoint";
import { LanguageController } from "@controllers/language.controller";
import { LanguageMiddleware } from "@middlewares/language.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { LanguageSchema } from "@schemas/language.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const languageRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new LanguageEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(LanguageSchema.getMany)] },
    SecureUtil.apiResponser(LanguageController.getMany),
  );
  fastify.get(
    endPoint.GET_DEFAULT,
    { preHandler: [RequestMiddleware.check(LanguageSchema.getDefault)] },
    SecureUtil.apiResponser(LanguageController.getDefault),
  );
  fastify.get(
    endPoint.GET_FLAGS,
    {
      preHandler: [
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(LanguageEndPointPermission.GET_FLAGS),
      ],
    },
    SecureUtil.apiResponser(LanguageController.getFlags),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    { preHandler: [RequestMiddleware.check(LanguageSchema.getWithId)] },
    SecureUtil.apiResponser(LanguageController.getWithId),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [
        RequestMiddleware.check(LanguageSchema.post),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(LanguageEndPointPermission.ADD),
      ],
    },
    SecureUtil.apiResponser(LanguageController.add),
  );
  fastify.put(
    endPoint.UPDATE_RANK_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(LanguageSchema.putRankWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(LanguageEndPointPermission.UPDATE),
        LanguageMiddleware.checkWithId,
      ],
    },
    SecureUtil.apiResponser(LanguageController.updateRankWithId),
  );
  fastify.put(
    endPoint.UPDATE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(LanguageSchema.putWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(LanguageEndPointPermission.UPDATE),
        LanguageMiddleware.checkWithId,
        LanguageMiddleware.checkIsDefaultWithId,
      ],
    },
    SecureUtil.apiResponser(LanguageController.updateWithId),
  );
  done();
};
