import { PostTermEndPoint } from "@constants/endPoints/postTerm.endPoint";
import { PostTermController } from "@controllers/postTerm.controller";
import { PostTermMiddleware } from "@middlewares/postTerm.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { ViewMiddleware } from "@middlewares/view.middleware";
import { PostTermSchema } from "@schemas/postTerm.schema";
import { PermissionUtil } from "@utils/permission.util";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const postTermRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostTermEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(PostTermSchema.getMany)],
    controller: PostTermController.getMany,
  });
  router.get(endPoint.GET_WITH_URL, {
    middlewares: [RequestMiddleware.check(PostTermSchema.getWithURL)],
    controller: PostTermController.getWithURL,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(PostTermSchema.getWithId), SessionAuthMiddleware.check],
    controller: PostTermController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(PostTermSchema.post),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission("PUT")),
    ],
    controller: PostTermController.add,
  });
  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostTermSchema.putRankWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostTermMiddleware.checkWithId,
      PostTermMiddleware.checkIsAuthorWithId,
    ],
    controller: PostTermController.updateRankWithId,
  });
  router.put(endPoint.UPDATE_VIEW_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostTermSchema.putViewWithId),
      PostTermMiddleware.checkWithId,
      ViewMiddleware.check,
    ],
    controller: PostTermController.updateViewWithId,
  });
  router.put(endPoint.UPDATE_STATUS, {
    middlewares: [
      RequestMiddleware.check(PostTermSchema.putStatusMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostTermMiddleware.checkMany,
      PostTermMiddleware.checkIsAuthorMany,
    ],
    controller: PostTermController.updateStatusMany,
  });
  router.put(endPoint.UPDATE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostTermSchema.putWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostTermMiddleware.checkWithId,
      PostTermMiddleware.checkIsAuthorWithId,
    ],
    controller: PostTermController.updateWithId,
  });
  router.delete(endPoint.DELETE, {
    middlewares: [
      RequestMiddleware.check(PostTermSchema.deleteMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission("PUT")),
      PostTermMiddleware.checkMany,
      PostTermMiddleware.checkIsAuthorMany,
    ],
    controller: PostTermController.deleteMany,
  });
  done();
};
