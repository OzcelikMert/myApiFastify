import { PostCommentEndPoint } from "@constants/endPoints/postComment.endPoint";
import { PostCommentController } from "@controllers/postComment.controller";
import { PostCommentMiddleware } from "@middlewares/postComment.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { PostCommentSchema } from "@schemas/postComment.schema";
import { PermissionUtil } from "@utils/permission.util";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const postCommentRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostCommentEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(PostCommentSchema.getMany)] },
    SecureUtil.apiResponser(PostCommentController.getMany),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(PostCommentSchema.getWithId),
        SessionAuthMiddleware.check,
      ],
    },
    SecureUtil.apiResponser(PostCommentController.getWithId),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [RequestMiddleware.check(PostCommentSchema.post), SessionAuthMiddleware.check],
    },
    SecureUtil.apiResponser(PostCommentController.add),
  );
  fastify.put(
    endPoint.UPDATE_STATUS,
    {
      preHandler: [
        RequestMiddleware.check(PostCommentSchema.putStatusMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission()),
        PostCommentMiddleware.checkMany,
        PostCommentMiddleware.checkIsAuthorWithIdForPost,
      ],
    },
    SecureUtil.apiResponser(PostCommentController.updateStatusMany),
  );
  fastify.put(
    endPoint.UPDATE_LIKE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(PostCommentSchema.putLikeWithId),
        SessionAuthMiddleware.check,
        PostCommentMiddleware.checkWithId,
      ],
    },
    SecureUtil.apiResponser(PostCommentController.updateLikeWithId),
  );
  fastify.delete(
    endPoint.DELETE,
    {
      preHandler: [
        RequestMiddleware.check(PostCommentSchema.deleteMany),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(PermissionUtil.getPostPermission("PUT")),
        PostCommentMiddleware.checkMany,
        PostCommentMiddleware.checkIsAuthorWithIdForPost,
      ],
    },
    SecureUtil.apiResponser(PostCommentController.deleteMany),
  );
  done();
};
