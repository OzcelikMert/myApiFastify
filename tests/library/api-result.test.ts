import { describe, expect, it } from "vitest";
import { ApiErrorCodes } from "../../src/library/api/errorCodes";
import { ApiResult } from "../../src/library/api/result";
import { ApiStatusCodes } from "../../src/library/api/statusCodes";

describe("ApiResult", () => {
  it("initializes response fields with successful defaults", () => {
    const result = new ApiResult({ value: 3 });
    expect(result.data).toEqual({ value: 3 });
    expect(result.status).toBe(true);
    expect(result.getStatusCode).toBe(ApiStatusCodes.success);
    expect(result.getErrorCode).toBe(ApiErrorCodes.success);
  });

  it("updates code messages through the public setters", () => {
    const result = new ApiResult();
    result.setStatusCode = ApiStatusCodes.badRequest;
    result.setErrorCode = ApiErrorCodes.incorrectData;
    expect(result.getStatusCode).toBe(ApiStatusCodes.badRequest);
    expect(result.getErrorCode).toBe(ApiErrorCodes.incorrectData);
    expect(result.statusCodeMessage).toBeTruthy();
    expect(result.errorCodeMessage).toBeTruthy();
  });
});
