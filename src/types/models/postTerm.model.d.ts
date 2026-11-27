import { PostTermTypeId } from "@constants/postTermTypes";
import { PostTypeId } from "@constants/postTypes";
import { StatusId } from "@constants/status";
import { ObjectId } from "mongoose";

export interface IPostTermModel {
  _id: string | ObjectId;
  postTypeId: PostTypeId;
  typeId: PostTermTypeId;
  statusId: StatusId;
  parentId?: string | ObjectId;
  authorId: string | ObjectId;
  lastAuthorId: string | ObjectId;
  rank: number;
  contents: IPostTermContentModel[];
  updatedAt?: string;
  createdAt?: string;
}

export interface IPostTermContentModel {
  langId: string | ObjectId;
  image?: string;
  title?: string;
  shortContent?: string;
  content?: string;
  url?: string;
  views?: number;
}
