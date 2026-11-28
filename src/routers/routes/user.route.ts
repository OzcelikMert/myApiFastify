import { UserEndPointPermission } from "@constants/endPointPermissions/user.endPoint.permission";
import { UserEndPoint } from "@constants/endPoints/user.endPoint";
import { UserController } from "@controllers/user.controller";
import { UserMiddleware } from "@middlewares/user.middleware";
import { UserSchema } from "@schemas/user.schema";
import { RouterUtil } from "@utils/router.util";
import type { FastifyInstance } from "fastify";

export const userRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new UserEndPoint("");
  const router = new RouterUtil(fastify);

  router.get(endPoint.GET, {
    schema: UserSchema.getMany,
    controller: UserController.getMany,
  });

  router.get(endPoint.GET_WITH_URL, {
    schema: UserSchema.getWithURL,
    controller: UserController.getWithURL,
  });

  router.get(endPoint.GET_WITH_ID, {
    auth: true,
    schema: UserSchema.getWithId,
    controller: UserController.getWithId,
  });

  router.post(endPoint.ADD, {
    auth: true,
    permission: UserEndPointPermission.ADD,
    schema: UserSchema.post,
    middlewares: [UserMiddleware.checkRoleRank, UserMiddleware.checkRegisteredUsername],
    controller: UserController.add,
  });

  router.put(endPoint.UPDATE_PROFILE, {
    auth: true,
    schema: UserSchema.putProfile,
    controller: UserController.updateProfile,
  });

  router.put(endPoint.UPDATE_PROFILE_IMAGE, {
    auth: true,
    schema: UserSchema.putProfileImage,
    controller: UserController.updateProfileImage,
  });

  router.put(endPoint.UPDATE_PASSWORD, {
    auth: true,
    schema: UserSchema.putPassword,
    middlewares: [UserMiddleware.checkPasswordWithSessionUsername],
    controller: UserController.updatePassword,
  });

  router.put(endPoint.UPDATE_WITH_ID, {
    auth: true,
    permission: UserEndPointPermission.UPDATE,
    schema: UserSchema.putWithId,
    middlewares: [
      UserMiddleware.checkWithId,
      UserMiddleware.checkRoleRank,
      UserMiddleware.checkRegisteredUsername,
    ],
    controller: UserController.updateWithId,
  });

  router.delete(endPoint.DELETE_WITH_ID, {
    auth: true,
    permission: UserEndPointPermission.DELETE,
    schema: UserSchema.deleteWithId,
    middlewares: [UserMiddleware.checkWithId, UserMiddleware.checkRoleRank],
    controller: UserController.deleteWithId,
  });

  done();
};
