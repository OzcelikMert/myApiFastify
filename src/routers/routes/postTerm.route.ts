import { PostTermEndPoint } from "@constants/endPoints/postTerm.endPoint";
import { PostTermController } from "@controllers/postTerm.controller";
import { PostTermMiddleware } from "@middlewares/postTerm.middleware";
import { ViewMiddleware } from "@middlewares/view.middleware";
import { PostTermSchema } from "@schemas/postTerm.schema";
import { PermissionUtil } from "@utils/permission.util";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const postTermRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostTermEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: PostTermSchema.getMany,
    controller: PostTermController.getMany,
  });

  router.get(endPoint.GET_WITH_URL, {
    schema: PostTermSchema.getWithURL,
    controller: PostTermController.getWithURL,
  });

  router.get(endPoint.GET_WITH_ID, {
    auth: true,
    schema: PostTermSchema.getWithId,
    controller: PostTermController.getWithId,
  });

  router.post(endPoint.ADD, {
    auth: true,
    permission: PermissionUtil.getPostPermission("PUT"),
    schema: PostTermSchema.post,
    controller: PostTermController.add,
  });

  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostTermSchema.putRankWithId,
    middlewares: [PostTermMiddleware.checkWithId, PostTermMiddleware.checkIsAuthorWithId],
    controller: PostTermController.updateRankWithId,
  });

  router.put(endPoint.UPDATE_VIEW_WITH_ID, {
    schema: PostTermSchema.putViewWithId,
    middlewares: [PostTermMiddleware.checkWithId, ViewMiddleware.check],
    controller: PostTermController.updateViewWithId,
  });

  router.put(endPoint.UPDATE_STATUS, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostTermSchema.putStatusMany,
    middlewares: [PostTermMiddleware.checkMany, PostTermMiddleware.checkIsAuthorMany],
    controller: PostTermController.updateStatusMany,
  });

  router.put(endPoint.UPDATE_WITH_ID, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostTermSchema.putWithId,
    middlewares: [PostTermMiddleware.checkWithId, PostTermMiddleware.checkIsAuthorWithId],
    controller: PostTermController.updateWithId,
  });

  router.delete(endPoint.DELETE, {
    auth: true,
    permission: PermissionUtil.getPostPermission("PUT"),
    schema: PostTermSchema.deleteMany,
    middlewares: [PostTermMiddleware.checkMany, PostTermMiddleware.checkIsAuthorMany],
    controller: PostTermController.deleteMany,
  });

  done();
};
