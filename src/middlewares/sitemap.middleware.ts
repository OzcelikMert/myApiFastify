import { ApiResult } from "@library/api/result";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyReply, FastifyRequest } from "fastify";

const check = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

export const SitemapMiddleware = {
  check: check,
};
