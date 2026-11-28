import { PostCommentEndPoint } from "@constants/endPoints/postComment.endPoint";
import { PostCommentController } from "@controllers/postComment.controller";
import { PostCommentMiddleware } from "@middlewares/postComment.middleware";
import { PostCommentSchema } from "@schemas/postComment.schema";
import { PermissionUtil } from "@utils/permission.util";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const postCommentRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostCommentEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: PostCommentSchema.getMany,
    controller: PostCommentController.getMany,
  });

  router.get(endPoint.GET_WITH_ID, {
    auth: true,
    schema: PostCommentSchema.getWithId,
    controller: PostCommentController.getWithId,
  });

  router.post(endPoint.ADD, {
    auth: true,
    schema: PostCommentSchema.post,
    controller: PostCommentController.add,
  });

  router.put(endPoint.UPDATE_STATUS, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostCommentSchema.putStatusMany,
    middlewares: [
      PostCommentMiddleware.checkMany,
      PostCommentMiddleware.checkIsAuthorWithIdForPost,
    ],
    controller: PostCommentController.updateStatusMany,
  });

  router.put(endPoint.UPDATE_LIKE_WITH_ID, {
    auth: true,
    schema: PostCommentSchema.putLikeWithId,
    middlewares: [PostCommentMiddleware.checkWithId],
    controller: PostCommentController.updateLikeWithId,
  });

  router.delete(endPoint.DELETE, {
    auth: true,
    permission: PermissionUtil.getPostPermission("PUT"),
    schema: PostCommentSchema.deleteMany,
    middlewares: [
      PostCommentMiddleware.checkMany,
      PostCommentMiddleware.checkIsAuthorWithIdForPost,
    ],
    controller: PostCommentController.deleteMany,
  });

  done();
};
