import { PostEndPointPermission } from "@constants/endPointPermissions/post.endPoint.permission";
import { PostEndPoint } from "@constants/endPoints/post.endPoint";
import { PostController } from "@controllers/post.controller";
import { PostMiddleware } from "@middlewares/post.middleware";
import { PostSchema } from "@schemas/post.schema";
import { PermissionUtil } from "@utils/permission.util";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const postRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new PostEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: PostSchema.getMany,
    controller: PostController.getMany,
  });

  router.get(endPoint.GET_COUNT, {
    schema: PostSchema.getCount,
    controller: PostController.getCount,
  });

  router.get(endPoint.GET_WITH_URL, {
    schema: PostSchema.getWithURL,
    controller: PostController.getWithURL,
  });

  router.get(endPoint.GET_PREV_NEXT_WITH_ID, {
    schema: PostSchema.getPrevNextWithId,
    controller: PostController.getPrevNextWithId,
  });

  router.get(endPoint.GET_WITH_ID, {
    auth: true,
    schema: PostSchema.getWithId,
    controller: PostController.getWithId,
  });

  router.post(endPoint.ADD, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostSchema.post,
    controller: PostController.add,
  });

  router.post(endPoint.ADD_PRODUCT, {
    auth: true,
    permission: PostEndPointPermission.ADD_PRODUCT,
    schema: PostSchema.postProduct,
    controller: PostController.addProduct,
  });

  router.put(endPoint.UPDATE_VIEW_WITH_ID, {
    schema: PostSchema.putViewWithId,
    middlewares: [
      PostMiddleware.checkWithId,
      //ViewMiddleware.check
    ],
    controller: PostController.updateViewWithId,
  });

  router.put(endPoint.UPDATE_RANK_WITH_ID, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostSchema.putRankWithId,
    middlewares: [
      PostMiddleware.checkUserRoleForPage,
      PostMiddleware.checkWithId,
      PostMiddleware.checkIsAuthorWithId,
    ],
    controller: PostController.updateRankWithId,
  });

  router.put(endPoint.UPDATE_STATUS, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostSchema.putStatusMany,
    middlewares: [
      PostMiddleware.checkUserRoleForPage,
      PostMiddleware.checkMany,
      PostMiddleware.checkIsAuthorMany,
    ],
    controller: PostController.updateStatusMany,
  });

  router.put(endPoint.UPDATE_PRODUCT_WITH_ID, {
    auth: true,
    permission: PostEndPointPermission.UPDATE_PRODUCT,
    schema: PostSchema.putProductWithId,
    middlewares: [
      PostMiddleware.checkWithId,
      PostMiddleware.checkIsAuthorWithId,
      PostMiddleware.checkPermissionWithId,
    ],
    controller: PostController.updateProductWithId,
  });

  router.put(endPoint.UPDATE_WITH_ID, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostSchema.putWithId,
    middlewares: [
      PostMiddleware.checkWithId,
      PostMiddleware.checkPermissionForPageWithId,
      PostMiddleware.checkIsAuthorWithId,
      PostMiddleware.checkPermissionWithId,
    ],
    controller: PostController.updateWithId,
  });

  router.delete(endPoint.DELETE, {
    auth: true,
    permission: PermissionUtil.getPostPermission(),
    schema: PostSchema.deleteMany,
    middlewares: [PostMiddleware.checkMany, PostMiddleware.checkIsAuthorMany],
    controller: PostController.deleteMany,
  });

  router.delete(endPoint.DELETE_PRODUCT, {
    auth: true,
    permission: PostEndPointPermission.DELETE_PRODUCT,
    schema: PostSchema.deleteProductMany,
    middlewares: [PostMiddleware.checkMany, PostMiddleware.checkIsAuthorMany],
    controller: PostController.deleteProductMany,
  });

  done();
};
