import type {
  IPostCommentDeleteManySchema,
  IPostCommentGetManySchema,
  IPostCommentGetWithIdSchema,
  IPostCommentPostSchema,
  IPostCommentPutLikeWithIdSchema,
  IPostCommentPutStatusManySchema,
  IPostCommentPutWithIdSchema,
} from "@schemas/postComment.schema";
import { PostCommentService } from "@services/db/postComment.service";
import type { IApiResponserMethod } from "@utils/secure.util";
import type { FastifyRequest } from "fastify";
import type { IPostCommentModel } from "types/models/postComment.model";
import type { IPostCommentGetDetailedResultService } from "types/services/db/postComment.service";

const getWithId: IApiResponserMethod<IPostCommentGetDetailedResultService> = async (
  req,
  apiResult,
) => {
  const reqData = req as IPostCommentGetWithIdSchema;
  apiResult.data = await PostCommentService.getDetailed({
    ...reqData.params,
    ...reqData.query,
  });
};

const getMany: IApiResponserMethod<IPostCommentGetDetailedResultService[]> = async (
  req,
  apiResult,
) => {
  const reqData = req as IPostCommentGetManySchema;
  apiResult.data = await PostCommentService.getManyDetailed({
    ...reqData.query,
  });
};

const add: IApiResponserMethod<IPostCommentModel> = async (req, apiResult) => {
  const reqData = req as IPostCommentPostSchema;
  apiResult.data = await PostCommentService.add({
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
    authorId: req.sessionAuth!.user!.userId.toString(),
  });
};

const updateWithId: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostCommentPutWithIdSchema;
  await PostCommentService.update({
    ...reqData.body,
    ...reqData.params,
  });
};

const updateLikeWithId: IApiResponserMethod<number> = async (req, apiResult) => {
  const reqData = req as IPostCommentPutLikeWithIdSchema;
  apiResult.data = await PostCommentService.updateLike({
    ...reqData.body,
    ...reqData.params,
    authorId: req.sessionAuth!.user!.userId.toString(),
  });
};

const updateStatusMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostCommentPutStatusManySchema;
  await PostCommentService.updateStatusMany({
    ...reqData.body,
    lastAuthorId: req.sessionAuth!.user!.userId.toString(),
  });
};

const deleteMany: IApiResponserMethod<unknown> = async (req, apiResult) => {
  const reqData = req as IPostCommentDeleteManySchema;
  await PostCommentService.deleteMany({
    ...reqData.body,
  });
};

export const PostCommentController = {
  getWithId: getWithId,
  getMany: getMany,
  add: add,
  updateWithId: updateWithId,
  updateLikeWithId: updateLikeWithId,
  updateStatusMany: updateStatusMany,
  deleteMany: deleteMany,
};
