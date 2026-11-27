import { SitemapEndPoint } from "@constants/endPoints/sitemap.endPoint";
import { SitemapController } from "@controllers/sitemap.controller";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SitemapSchema } from "@schemas/sitemap.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const sitemapRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SitemapEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET_MAPS, { controller: SitemapController.getMaps });
  router.get(endPoint.GET_POST, {
    middlewares: [RequestMiddleware.check(SitemapSchema.getPost)],
    controller: SitemapController.getPost,
  });
  router.get(endPoint.GET_POST_TERM, {
    middlewares: [RequestMiddleware.check(SitemapSchema.getPostTerm)],
    controller: SitemapController.getPostTerm,
  });
  done();
};
