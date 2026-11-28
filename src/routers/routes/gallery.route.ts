import { GalleryEndPoint } from "@constants/endPoints/gallery.endPoint";
import { GalleryController } from "@controllers/gallery.controller";
import { GalleryMiddleware } from "@middlewares/gallery.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { GallerySchema } from "@schemas/gallery.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const galleryRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new GalleryEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET_IMAGE, {
    auth: true,
    schema: GallerySchema.getMany,
    controller: GalleryController.getManyImage,
  });

  router.post(endPoint.ADD_IMAGE, {
    auth: true,
    controller: GalleryController.addImage,
  });

  router.delete(endPoint.DELETE_IMAGE, {
    auth: true,
    schema: GallerySchema.deleteMany,
    middlewares: [GalleryMiddleware.checkMany, GalleryMiddleware.checkIsAuthorMany],
    controller: GalleryController.deleteManyImage,
  });

  done();
};
