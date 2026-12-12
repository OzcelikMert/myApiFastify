import { ApiErrorCodes, getApiErrorCodeMessage } from "./errorCodes";
import { ApiStatusCodes, getApiStatusCodeMessage } from "./statusCodes";

export class ApiResult<Data = null, CustomData = any> {
  private errorCode: ApiErrorCodes = ApiErrorCodes.success;
  get getErrorCode() {
    return this.errorCode;
  }
  set setErrorCode(errorCode: ApiErrorCodes) {
    this.errorCode = errorCode;
    this.errorCodeMessage = getApiErrorCodeMessage(errorCode);
  }

  private statusCode: ApiStatusCodes = ApiStatusCodes.success;
  get getStatusCode() {
    return this.statusCode;
  }
  set setStatusCode(statusCode: ApiStatusCodes) {
    this.statusCode = statusCode;
    this.statusCodeMessage = getApiStatusCodeMessage(statusCode);
  }

  constructor(
    data: Data = null as Data,
    customData: CustomData = {} as CustomData,
    status: boolean = true,
    message: any = "",
    errorCode: ApiErrorCodes = ApiErrorCodes.success,
    statusCode: ApiStatusCodes = ApiStatusCodes.success,
    source: string = "",
  ) {
    this.data = data;
    this.customData = customData;
    this.status = status;
    this.message = message;
    this.setStatusCode = statusCode;
    this.setErrorCode = errorCode;
    this.source = source;
  }

  data: Data;
  customData: CustomData;
  status: boolean;
  message: any;
  source: string;
  errorCodeMessage: string = getApiErrorCodeMessage(this.errorCode);
  statusCodeMessage: string = getApiStatusCodeMessage(this.statusCode);
}
