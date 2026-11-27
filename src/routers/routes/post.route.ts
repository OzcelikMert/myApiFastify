import { PostEndPointPermission } from "@constants/endPointPermissions/post.endPoint.permission";
import { PostEndPoint } from "@constants/endPoints/post.endPoint";
import { PostController } from "@controllers/post.controller";
import { PostMiddleware } from "@middlewares/post.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { PostSchema } from "@schemas/post.schema";
import { PermissionUtil } from "@utils/permission.util";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const postRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(PostSchema.getMany)],
    controller: PostController.getMany,
  });
  router.get(endPoint.GET_COUNT, {
    middlewares: [RequestMiddleware.check(PostSchema.getCount)],
    controller: PostController.getCount,
  });
  router.get(endPoint.GET_WITH_URL, {
    middlewares: [RequestMiddleware.check(PostSchema.getWithURL)],
    controller: PostController.getWithURL,
  });
  router.get(endPoint.GET_PREV_NEXT_WITH_ID, {
    middlewares: [RequestMiddleware.check(PostSchema.getPrevNextWithId)],
    controller: PostController.getPrevNextWithId,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(PostSchema.getWithId), SessionAuthMiddleware.check],
    controller: PostController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(PostSchema.post),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
    ],
    controller: PostController.add,
  });
  router.post(endPoint.ADD_PRODUCT, {
    middlewares: [
      RequestMiddleware.check(PostSchema.postProduct),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PostEndPointPermission.ADD_PRODUCT),
    ],
    controller: PostController.addProduct,
  });
  router.put(endPoint.UPDATE_VIEW_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostSchema.putViewWithId),
      PostMiddleware.checkWithId,
      //ViewMiddleware.check,
    ],
    controller: PostController.updateViewWithId,
  });
  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostSchema.putRankWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostMiddleware.checkUserRoleForPage,
      PostMiddleware.checkWithId,
      PostMiddleware.checkIsAuthorWithId,
    ],
    controller: PostController.updateRankWithId,
  });
  router.put(endPoint.UPDATE_STATUS, {
    middlewares: [
      RequestMiddleware.check(PostSchema.putStatusMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostMiddleware.checkUserRoleForPage,
      PostMiddleware.checkMany,
      PostMiddleware.checkIsAuthorMany,
    ],
    controller: PostController.updateStatusMany,
  });
  router.put(endPoint.UPDATE_PRODUCT_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostSchema.putProductWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PostEndPointPermission.UPDATE_PRODUCT),
      PostMiddleware.checkWithId,
      PostMiddleware.checkIsAuthorWithId,
      PostMiddleware.checkPermissionWithId,
    ],
    controller: PostController.updateProductWithId,
  });
  router.put(endPoint.UPDATE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(PostSchema.putWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostMiddleware.checkWithId,
      PostMiddleware.checkPermissionForPageWithId,
      PostMiddleware.checkIsAuthorWithId,
      PostMiddleware.checkPermissionWithId,
    ],
    controller: PostController.updateWithId,
  });
  router.delete(endPoint.DELETE, {
    middlewares: [
      RequestMiddleware.check(PostSchema.deleteMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PermissionUtil.getPostPermission()),
      PostMiddleware.checkMany,
      PostMiddleware.checkIsAuthorMany,
    ],
    controller: PostController.deleteMany,
  });
  router.delete(endPoint.DELETE_PRODUCT, {
    middlewares: [
      RequestMiddleware.check(PostSchema.deleteProductMany),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(PostEndPointPermission.DELETE_PRODUCT),
      PostMiddleware.checkMany,
      PostMiddleware.checkIsAuthorMany,
    ],
    controller: PostController.deleteProductMany,
  });
  done();
};
