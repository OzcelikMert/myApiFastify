import { UserEndPointPermission } from "@constants/endPointPermissions/user.endPoint.permission";
import { UserEndPoint } from "@constants/endPoints/user.endPoint";
import { UserController } from "@controllers/user.controller";
import { UserMiddleware } from "@middlewares/user.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { UserSchema } from "@schemas/user.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const userRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new UserEndPoint("");
  const router = new RouterUtil(fastify);
  router.get(endPoint.GET, {
    middlewares: [RequestMiddleware.check(UserSchema.getMany)],
    controller: UserController.getMany,
  });
  router.get(endPoint.GET_WITH_URL, {
    middlewares: [RequestMiddleware.check(UserSchema.getWithURL)],
    controller: UserController.getWithURL,
  });
  router.get(endPoint.GET_WITH_ID, {
    middlewares: [RequestMiddleware.check(UserSchema.getWithId), SessionAuthMiddleware.check],
    controller: UserController.getWithId,
  });
  router.post(endPoint.ADD, {
    middlewares: [
      RequestMiddleware.check(UserSchema.post),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(UserEndPointPermission.ADD),
      UserMiddleware.checkRoleRank,
      UserMiddleware.checkRegisteredUsername,
    ],
    controller: UserController.add,
  });
  router.put(endPoint.UPDATE_PROFILE, {
    middlewares: [RequestMiddleware.check(UserSchema.putProfile), SessionAuthMiddleware.check],
    controller: UserController.updateProfile,
  });
  router.put(endPoint.UPDATE_PROFILE_IMAGE, {
    middlewares: [RequestMiddleware.check(UserSchema.putProfileImage), SessionAuthMiddleware.check],
    controller: UserController.updateProfileImage,
  });
  router.put(endPoint.UPDATE_PASSWORD, {
    middlewares: [
      RequestMiddleware.check(UserSchema.putPassword),
      SessionAuthMiddleware.check,
      UserMiddleware.checkPasswordWithSessionUsername,
    ],
    controller: UserController.updatePassword,
  });
  router.put(endPoint.UPDATE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(UserSchema.putWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(UserEndPointPermission.UPDATE),
      UserMiddleware.checkWithId,
      UserMiddleware.checkRoleRank,
      UserMiddleware.checkRegisteredUsername,
    ],
    controller: UserController.updateWithId,
  });
  router.delete(endPoint.DELETE_WITH_ID, {
    middlewares: [
      RequestMiddleware.check(UserSchema.deleteWithId),
      SessionAuthMiddleware.check,
      PermissionMiddleware.check(UserEndPointPermission.DELETE),
      UserMiddleware.checkWithId,
      UserMiddleware.checkRoleRank,
    ],
    controller: UserController.deleteWithId,
  });
  done();
};
