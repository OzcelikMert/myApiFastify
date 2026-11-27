import { PostCommentEndPoint } from "@constants/endPoints/postComment.endPoint";
import { PostCommentController } from "@controllers/postComment.controller";
import { PostCommentMiddleware } from "@middlewares/postComment.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { PostCommentSchema } from "@schemas/postComment.schema";
import { PermissionUtil } from "@utils/permission.util";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const postCommentRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostCommentEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(PostCommentSchema.getMany)],
    controller: PostCommentController.getMany,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostCommentSchema.getWithId),
      SessionAuthMiddleware.check,
    ],
    controller: PostCommentController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [RequestMiddleware.check(PostCommentSchema.post), SessionAuthMiddleware.check],
    controller: PostCommentController.add,
  });
  router.put(endPoint.UPDATE_STATUS, {
    middlewares: [
      RequestMiddleware.check(PostCommentSchema.putStatusMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostCommentMiddleware.checkMany,
      PostCommentMiddleware.checkIsAuthorWithIdForPost,
    ],
    controller: PostCommentController.updateStatusMany,
  });
  router.put(endPoint.UPDATE_LIKE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostCommentSchema.putLikeWithId),
      SessionAuthMiddleware.check,
      PostCommentMiddleware.checkWithId,
    ],
    controller: PostCommentController.updateLikeWithId,
  });
  router.delete(endPoint.DELETE, {
    middlewares: [
      RequestMiddleware.check(PostCommentSchema.deleteMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission("PUT")),
      PostCommentMiddleware.checkMany,
      PostCommentMiddleware.checkIsAuthorWithIdForPost,
    ],
    controller: PostCommentController.deleteMany,
  });
  done();
};
