import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { VariableLibrary } from "@library/variable";
import { SecureUtil } from "@utils/secure.util";
import type { IViewPostSchema } from "@schemas/view.schema";
import { ViewService } from "@services/db/view.service";
import type { FastifyReply, FastifyRequest } from "fastify";
import { lookup } from "geoip-lite";
import { DateLibrary } from "@library/variable/date";

const check = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser(req, reply, async () => {
    const apiResult = new ApiResult();

    const reqData = req as IViewPostSchema;

    const url = VariableLibrary.isEmpty(reqData.body.url) ? "/" : reqData.body.url;
    const ip = req.ip;

    const dateStart = new Date(),
      dateEnd = new Date();
    dateStart.setHours(0, 0, 0, 0);
    dateEnd.setHours(0, 0, 0, 0);
    DateLibrary.addDays(dateEnd, 1);

    const serviceResult = await ViewService.get({
      ip: ip,
      url: url,
      dateStart: dateStart,
      dateEnd: dateEnd,
    });

    if (serviceResult) {
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.registeredData;
      apiResult.setStatusCode = ApiStatusCodes.conflict;
    } else {
      const ipDetail = lookup(req.ip);
      await ViewService.add({
        ...reqData.body,
        ip: ip,
        url: url,
        ...ipDetail,
      });
    }

    if (!apiResult.status) {
      await reply.status(apiResult.getStatusCode).send(apiResult);
    }
  });
};

export const ViewMiddleware = {
  check: check,
};
