import { PathUtil } from "@utils/path.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import { checkDiskSpace } from "check-disk-space";
import type { FastifyRequest } from "fastify";
import { OSUtils } from "node-os-utils";
import os from "os";

const get: IApiResponserMethod<{
  cpu: string;
  memory: string;
  storage: string;
}> = async (req, apiResult) => {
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
};

export const ServerInfoController = {
  get: get,
};
