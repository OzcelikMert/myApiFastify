import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { VariableLibrary } from "@library/variable";
import { DateLibrary } from "@library/variable/date";
import type { IViewPostSchema } from "@schemas/view.schema";
import { ViewService } from "@services/db/view.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import { lookup } from "geoip-lite";

const check: IApiResponserMethod<unknown> = async (req, apiResult) => {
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
};

export const ViewMiddleware = {
  check: check,
};
