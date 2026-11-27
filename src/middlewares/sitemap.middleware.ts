import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";

const check: IApiResponserMethod<unknown> = async (req, apiResult) => {};

export const SitemapMiddleware = {
  check: check,
};
