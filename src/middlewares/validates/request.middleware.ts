import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { ZodType } from "zod";

const check =
  (schema: ZodType): IApiResponserMethod =>
  async (req, apiResult) => {
    try {
      const validatedData = await schema.safeParseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (validatedData.success) {
        Object.assign(req, validatedData.data);
        return;
      }

      apiResult.status = false;
      apiResult.message = validatedData.error.format();
      apiResult.customData = {
        query: req.query,
        body: req.body,
        params: req.params,
      };
    } catch (error: any) {
      apiResult.status = false;
      apiResult.message = error.format ? error.format() : (error.errors ?? "");
    }

    apiResult.setErrorCode = ApiErrorCodes.incorrectData;
    apiResult.setStatusCode = ApiStatusCodes.badRequest;
  };

export const RequestMiddleware = {
  check,
};
