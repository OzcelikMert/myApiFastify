import { PostTermTypeId } from "@constants/postTermTypes";
import { PostTypeId } from "@constants/postTypes";
import { StatusId } from "@constants/status";
import mongoose from "mongoose";

export interface IPostTermModel {
  _id: string | mongoose.Types.ObjectId;
  postTypeId: PostTypeId;
  typeId: PostTermTypeId;
  statusId: StatusId;
  parentId?: string | mongoose.Types.ObjectId;
  authorId: string | mongoose.Types.ObjectId;
  lastAuthorId: string | mongoose.Types.ObjectId;
  rank: number;
  contents: IPostTermContentModel[];
  updatedAt?: string;
  createdAt?: string;
}

export interface IPostTermContentModel {
  langId: string | mongoose.Types.ObjectId;
  image?: string;
  title?: string;
  shortContent?: string;
  content?: string;
  url?: string;
  views?: number;
}
