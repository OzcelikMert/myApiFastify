import { PostTermTypeId } from "@constants/postTermTypes";
import { PostTypeId } from "@constants/postTypes";
import type { ISitemapGetPostSchema, ISitemapGetPostTermSchema } from "@schemas/sitemap.schema";
import { SitemapService } from "@services/db/sitemap.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type {
  ISitemapGetMapsResultService,
  ISitemapGetPostResultService,
  ISitemapGetPostTermResultService,
} from "types/services/db/sitemap.service";

const getMaps: IApiResponserMethod<ISitemapGetMapsResultService> = async (req, apiResult) => {
  apiResult.data = {
    post: await SitemapService.getPostCount({
      typeId: [PostTypeId.Page, PostTypeId.Portfolio, PostTypeId.Blog],
    }),
    postTerm: await SitemapService.getPostTermCount({
      postTypeId: [PostTypeId.Portfolio, PostTypeId.Blog],
      typeId: [PostTermTypeId.Category, PostTermTypeId.Tag],
    }),
  };
};

const getPost: IApiResponserMethod<ISitemapGetPostResultService[]> = async (req, apiResult) => {
  const reqData = req as ISitemapGetPostSchema;
  apiResult.data = await SitemapService.getPost(reqData.query);
};

const getPostTerm: IApiResponserMethod<ISitemapGetPostTermResultService[]> = async (
  req,
  apiResult,
) => {
  const reqData = req as ISitemapGetPostTermSchema;
  apiResult.data = await SitemapService.getPostTerm(reqData.query);
};

export const SitemapController = {
  getMaps: getMaps,
  getPost: getPost,
  getPostTerm: getPostTerm,
};
