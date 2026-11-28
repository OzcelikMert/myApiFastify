import { StatusId } from "@constants/status";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type { IAuthPostSchema } from "@schemas/auth.schema";
import { UserService } from "@services/db/user.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import { SessionAuthUtil } from "@utils/sessinAuth.util";
import type { IAuthLoginResultController } from "types/controllers/auth.controller";
import type { ISessionAuth, ISessionAuthUser } from "types/services/db/sessionAuth.service";

const getSession: IApiResponserMethod<ISessionAuth> = async (req, apiResult) => {
  apiResult.data = {
    _id: req.sessionAuth?._id,
    user: req.sessionAuth?.user!,
  };
};

const login: IApiResponserMethod<IAuthLoginResultController> = async (req, apiResult) => {
  const reqData = req as IAuthPostSchema;

  const user = await UserService.get({
    ...reqData.body,
  });

  if (user) {
    const date = new Date();

    const sessionAuthUser: ISessionAuthUser = {
      userId: user._id.toString(),
      username: user.username,
      email: user.email,
      name: user.name,
      url: user.url ?? "",
      image: user.image,
      roleId: user.roleId,
      ip: req.ip,
      permissions: user.permissions,
      createdAt: date,
      updatedAt: date,
      refreshedAt: date,
    };

    apiResult.data = sessionAuthUser;

    if (user.statusId === StatusId.Active) {
      const token = SessionAuthUtil.createToken(
        user._id.toString(),
        user.username,
        user.password,
        req.ip,
      );
      req.sessionAuth?.set("_id", token);

      req.sessionAuth?.set("user", sessionAuthUser);
      apiResult.data = {
        ...apiResult.data,
        tokenId: token,
      };
    } else {
      apiResult.data = {
        ...apiResult.data,
        statusId: user.statusId,
        banDateEnd: user.banDateEnd,
        banComment: user.banComment,
      };
      apiResult.status = false;
      apiResult.setErrorCode = ApiErrorCodes.noPerm;
      apiResult.setStatusCode = ApiStatusCodes.forbidden;
    }
  } else {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.notFound;
    apiResult.setStatusCode = ApiStatusCodes.notFound;
  }
};

const logOut: IApiResponserMethod = async (req) => {
  req.sessionAuth?.delete();
};

export const AuthController = {
  getSession: getSession,
  login: login,
  logOut: logOut,
};
