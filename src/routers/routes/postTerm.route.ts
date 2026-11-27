import { PostTermEndPoint } from "@constants/endPoints/postTerm.endPoint";
import { PostTermController } from "@controllers/postTerm.controller";
import { PostTermMiddleware } from "@middlewares/postTerm.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { ViewMiddleware } from "@middlewares/view.middleware";
import { PostTermSchema } from "@schemas/postTerm.schema";
import { PermissionUtil } from "@utils/permission.util";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const postTermRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostTermEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(PostTermSchema.getMany)] },
    SecureUtil.apiResponser(PostTermController.getMany),
  );
  fastify.get(
    endPoint.GET_WITH_URL,
    { preHandler: [RequestMiddleware.check(PostTermSchema.getWithURL)] },
    SecureUtil.apiResponser(PostTermController.getWithURL),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    {
      preHandler: [RequestMiddleware.check(PostTermSchema.getWithId), SessionAuthMiddleware.check],
    },
    SecureUtil.apiResponser(PostTermController.getWithId),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [
        RequestMiddleware.check(PostTermSchema.post),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission("PUT")),
      ],
    },
    SecureUtil.apiResponser(PostTermController.add),
  );
  fastify.put(
    endPoint.UPDATE_RANK_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(PostTermSchema.putRankWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission()),
        PostTermMiddleware.checkWithId,
        PostTermMiddleware.checkIsAuthorWithId,
      ],
    },
    SecureUtil.apiResponser(PostTermController.updateRankWithId),
  );
  fastify.put(
    endPoint.UPDATE_VIEW_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(PostTermSchema.putViewWithId),
        PostTermMiddleware.checkWithId,
        ViewMiddleware.check,
      ],
    },
    SecureUtil.apiResponser(PostTermController.updateViewWithId),
  );
  fastify.put(
    endPoint.UPDATE_STATUS,
    {
      preHandler: [
        RequestMiddleware.check(PostTermSchema.putStatusMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission()),
        PostTermMiddleware.checkMany,
        PostTermMiddleware.checkIsAuthorMany,
      ],
    },
    SecureUtil.apiResponser(PostTermController.updateStatusMany),
  );
  fastify.put(
    endPoint.UPDATE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(PostTermSchema.putWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission()),
        PostTermMiddleware.checkWithId,
        PostTermMiddleware.checkIsAuthorWithId,
      ],
    },
    SecureUtil.apiResponser(PostTermController.updateWithId),
  );
  fastify.delete(
    endPoint.DELETE,
    {
      preHandler: [
        RequestMiddleware.check(PostTermSchema.deleteMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission("PUT")),
        PostTermMiddleware.checkMany,
        PostTermMiddleware.checkIsAuthorMany,
      ],
    },
    SecureUtil.apiResponser(PostTermController.deleteMany),
  );
  done();
};
