import { SitemapEndPoint } from "@constants/endPoints/sitemap.endPoint";
import { SitemapController } from "@controllers/sitemap.controller";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SitemapSchema } from "@schemas/sitemap.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const sitemapRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new SitemapEndPoint("");
  fastify.get(endPoint.GET_MAPS, SitemapController.getMaps);
  fastify.get(
    endPoint.GET_POST,
    { preHandler: [RequestMiddleware.check(SitemapSchema.getPost)] },
    SecureUtil.apiResponser(SitemapController.getPost),
  );
  fastify.get(
    endPoint.GET_POST_TERM,
    { preHandler: [RequestMiddleware.check(SitemapSchema.getPostTerm)] },
    SecureUtil.apiResponser(SitemapController.getPostTerm),
  );
  done();
};
