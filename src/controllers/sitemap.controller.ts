import { PostTermTypeId } from "@constants/postTermTypes";
import { PostTypeId } from "@constants/postTypes";
import { ApiResult } from "@library/api/result";
import { SecureUtil } from "@utils/secure.util";
import type { ISitemapGetPostSchema, ISitemapGetPostTermSchema } from "@schemas/sitemap.schema";
import { SitemapService } from "@services/db/sitemap.service";
import type { FastifyReply, FastifyRequest } from "fastify";
import type {
  ISitemapGetMapsResultService,
  ISitemapGetPostResultService,
  ISitemapGetPostTermResultService,
} from "types/services/db/sitemap.service";

const getMaps = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISitemapGetMapsResultService>();

    apiResult.data = {
      post: await SitemapService.getPostCount({
        typeId: [PostTypeId.Page, PostTypeId.Portfolio, PostTypeId.Blog],
      }),
      postTerm: await SitemapService.getPostTermCount({
        postTypeId: [PostTypeId.Portfolio, PostTypeId.Blog],
        typeId: [PostTermTypeId.Category, PostTermTypeId.Tag],
      }),
    };

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const getPost = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISitemapGetPostResultService[]>();

    const reqData = req as ISitemapGetPostSchema;

    apiResult.data = await SitemapService.getPost(reqData.query);

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

const getPostTerm = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<ISitemapGetPostTermResultService[]>();

    const reqData = req as ISitemapGetPostTermSchema;

    apiResult.data = await SitemapService.getPostTerm(reqData.query);

    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

export const SitemapController = {
  getMaps: getMaps,
  getPost: getPost,
  getPostTerm: getPostTerm,
};
