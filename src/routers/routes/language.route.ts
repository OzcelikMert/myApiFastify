import { LanguageEndPointPermission } from "@constants/endPointPermissions/language.endPoint.permission";
import { LanguageEndPoint } from "@constants/endPoints/language.endPoint";
import { LanguageController } from "@controllers/language.controller";
import { LanguageMiddleware } from "@middlewares/language.middleware";
import { LanguageSchema } from "@schemas/language.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const languageRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new LanguageEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: LanguageSchema.getMany,
    controller: LanguageController.getMany,
  });

  router.get(endPoint.GET_DEFAULT, {
    schema: LanguageSchema.getDefault,
    controller: LanguageController.getDefault,
  });

  router.get(endPoint.GET_FLAGS, {
    auth: true,
    permission: LanguageEndPointPermission.GET_FLAGS,
    controller: LanguageController.getFlags,
  });

  router.get(endPoint.GET_WITH_ID, {
    schema: LanguageSchema.getWithId,
    controller: LanguageController.getWithId,
  });
  
  router.post(endPoint.ADD, {
    auth: true,
    permission: LanguageEndPointPermission.ADD,
    schema: LanguageSchema.post,
    controller: LanguageController.add,
  });

  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    auth: true,
    permission: LanguageEndPointPermission.UPDATE,
    schema: LanguageSchema.putRankWithId,
    middlewares: [LanguageMiddleware.checkWithId],
    controller: LanguageController.updateRankWithId,
  });

  router.put(endPoint.UPDATE_WITH_ID, {
    auth: true,
    permission: LanguageEndPointPermission.UPDATE,
    schema: LanguageSchema.putWithId,
    middlewares: [LanguageMiddleware.checkWithId, LanguageMiddleware.checkIsDefaultWithId],
    controller: LanguageController.updateWithId,
  });
  
  done();
};
