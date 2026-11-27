import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiStatusCodes } from "@library/api/statusCodes";
import type { IGalleryDeleteManySchema } from "@schemas/gallery.schema";
import { GalleryService } from "@services/db/gallery.service";
import { PermissionUtil } from "@utils/permission.util";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { IGalleryModel } from "types/models/gallery.model";

const checkMany: IApiResponserMethod<IGalleryModel[]> = async (req, apiResult) => {
  const reqData = req as IGalleryDeleteManySchema;
  const serviceResult = await GalleryService.getMany({
    _id: reqData.body._id,
  });
  if (serviceResult.length === 0 || serviceResult.length !== reqData.body._id.length) {
    apiResult.status = false;
    apiResult.setErrorCode = ApiErrorCodes.notFound;
    apiResult.setStatusCode = ApiStatusCodes.notFound;
  } else {
    req.cachedAnyServiceResult = serviceResult;
  }
};

const checkIsAuthorMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const _reqData = req as IGalleryDeleteManySchema;
  if (
    !PermissionUtil.checkPermissionRoleRank(
      req.sessionAuth?.user?.roleId || UserRoleId.User,
      UserRoleId.Editor,
    )
  ) {
    const serviceResult = req.cachedAnyServiceResult as IGalleryModel[];

    if (serviceResult) {
      for (const item of serviceResult) {
        if (item.authorId.toString() !== req.sessionAuth?.user?.userId.toString()) {
          apiResult.status = false;
          apiResult.setErrorCode = ApiErrorCodes.noPerm;
          apiResult.setStatusCode = ApiStatusCodes.forbidden;
          break;
        }
      }
    }
  }
};

export const GalleryMiddleware = {
  checkMany: checkMany,
  checkIsAuthorMany: checkIsAuthorMany,
};
