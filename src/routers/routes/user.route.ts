import { UserEndPointPermission } from "@constants/endPointPermissions/user.endPoint.permission";
import { UserEndPoint } from "@constants/endPoints/user.endPoint";
import { UserController } from "@controllers/user.controller";
import { UserMiddleware } from "@middlewares/user.middleware";
import { PermissionMiddleware } from "@middlewares/validates/permission.middleware";
import { RequestMiddleware } from "@middlewares/validates/request.middleware";
import { SessionAuthMiddleware } from "@middlewares/validates/sessionAuth.middleware";
import { UserSchema } from "@schemas/user.schema";
import { SecureUtil } from "@utils/secure.util";
import type { FastifyInstance } from "fastify";

export const userRoute = (fastify: FastifyInstance, _opts: {}, done: () => void) => {
  const endPoint = new UserEndPoint("");
  fastify.get(
    endPoint.GET,
    { preHandler: [RequestMiddleware.check(UserSchema.getMany)] },
    SecureUtil.apiResponser(UserController.getMany),
  );
  fastify.get(
    endPoint.GET_WITH_URL,
    { preHandler: [RequestMiddleware.check(UserSchema.getWithURL)] },
    SecureUtil.apiResponser(UserController.getWithURL),
  );
  fastify.get(
    endPoint.GET_WITH_ID,
    {
      preHandler: [RequestMiddleware.check(UserSchema.getWithId), SessionAuthMiddleware.check],
    },
    SecureUtil.apiResponser(UserController.getWithId),
  );
  fastify.post(
    endPoint.ADD,
    {
      preHandler: [
        RequestMiddleware.check(UserSchema.post),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(UserEndPointPermission.ADD),
        UserMiddleware.checkRoleRank,
        UserMiddleware.checkRegisteredUsername,
      ],
    },
    SecureUtil.apiResponser(UserController.add),
  );
  fastify.put(
    endPoint.UPDATE_PROFILE,
    {
      preHandler: [RequestMiddleware.check(UserSchema.putProfile), SessionAuthMiddleware.check],
    },
    SecureUtil.apiResponser(UserController.updateProfile),
  );
  fastify.put(
    endPoint.UPDATE_PROFILE_IMAGE,
    {
      preHandler: [
        RequestMiddleware.check(UserSchema.putProfileImage),
        SessionAuthMiddleware.check,
      ],
    },
    SecureUtil.apiResponser(UserController.updateProfileImage),
  );
  fastify.put(
    endPoint.UPDATE_PASSWORD,
    {
      preHandler: [
        RequestMiddleware.check(UserSchema.putPassword),
        SessionAuthMiddleware.check,
        UserMiddleware.checkPasswordWithSessionUsername,
      ],
    },
    SecureUtil.apiResponser(UserController.updatePassword),
  );
  fastify.put(
    endPoint.UPDATE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(UserSchema.putWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(UserEndPointPermission.UPDATE),
        UserMiddleware.checkWithId,
        UserMiddleware.checkRoleRank,
        UserMiddleware.checkRegisteredUsername,
      ],
    },
    SecureUtil.apiResponser(UserController.updateWithId),
  );
  fastify.delete(
    endPoint.DELETE_WITH_ID,
    {
      preHandler: [
        RequestMiddleware.check(UserSchema.deleteWithId),
        SessionAuthMiddleware.check,
        PermissionMiddleware.check(UserEndPointPermission.DELETE),
        UserMiddleware.checkWithId,
        UserMiddleware.checkRoleRank,
      ],
    },
    SecureUtil.apiResponser(UserController.deleteWithId),
  );
  done();
};
