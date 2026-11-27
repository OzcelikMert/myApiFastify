import { ApiResult } from "@library/api/result";
import { SecureUtil } from "@utils/secure.util";
import { PathUtil } from "@utils/path.util";
import { checkDiskSpace } from "check-disk-space";
import type { FastifyReply, FastifyRequest } from "fastify";
import { OSUtils } from "node-os-utils";
import os from "os";

const get = async (req: FastifyRequest, reply: FastifyReply) => {
  return await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult<{
      cpu: string;
      memory: string;
      storage: string;
    }>();
    const osutils = new OSUtils();
    const cpu = await osutils.cpu.usage();
    const diskSpace = await checkDiskSpace(PathUtil.getRootPath());
    if (cpu.success) {
      apiResult.data = {
        cpu: cpu.data.toFixed(2),
        memory: (100 - (100 / os.totalmem()) * os.freemem()).toFixed(2),
        storage: (100 - (diskSpace.free * 100) / diskSpace.size).toFixed(2),
      };
    }
    await reply.status(apiResult.getStatusCode).send(apiResult);
  });
};

export const ServerInfoController = {
  get: get,
};
