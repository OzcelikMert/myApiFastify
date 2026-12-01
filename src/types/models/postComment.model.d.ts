import { PostTypeId } from "@constants/postTypes";
import { StatusId } from "@constants/status";
import mongoose from "mongoose";

export interface IPostCommentModel {
  _id?: string | mongoose.Types.ObjectId;
  parentId?: string | mongoose.Types.ObjectId;
  authorId: string | mongoose.Types.ObjectId;
  lastAuthorId: string | mongoose.Types.ObjectId;
  postId: string | mongoose.Types.ObjectId;
  postTypeId: PostTypeId;
  message: string;
  likes: string[] | mongoose.Types.ObjectId[];
  likeCount: number;
  statusId: StatusId;
}
