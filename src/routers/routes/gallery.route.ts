import { GalleryEndPoint } from "@constants/endPoints/gallery.endPoint";
import { GalleryController } from "@controllers/gallery.controller";
import { GalleryMiddleware } from "@middlewares/gallery.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { GallerySchema } from "@schemas/gallery.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const galleryRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new GalleryEndPoint("");
  fastify.get(
    endPoint.GET_IMAGE,
    {
      preHandler: [RequestMiddleware.check(GallerySchema.getMany), SessionAuthMiddleware.check],
    },
    SecureUtil.apiResponser(GalleryController.getManyImage),
  );
  fastify.post(
    endPoint.ADD_IMAGE,
    { preHandler: [SessionAuthMiddleware.check] },
    SecureUtil.apiResponser(GalleryController.addImage),
  );
  fastify.delete(
    endPoint.DELETE_IMAGE,
    {
      preHandler: [
        RequestMiddleware.check(GallerySchema.deleteMany),
        SessionAuthMiddleware.check,
        GalleryMiddleware.checkMany,
        GalleryMiddleware.checkIsAuthorMany,
      ],
    },
    SecureUtil.apiResponser(GalleryController.deleteManyImage),
  );
  done();
};
