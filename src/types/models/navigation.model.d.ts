import { StatusId } from "@constants/status";
import mongoose from "mongoose";

export interface INavigationModel {
  _id?: string | mongoose.Types.ObjectId;
  statusId: StatusId;
  parentId?: string | mongoose.Types.ObjectId;
  authorId: string | mongoose.Types.ObjectId;
  lastAuthorId: string | mongoose.Types.ObjectId;
  rank: number;
  isPrimary: boolean;
  isSecondary: boolean;
  contents: INavigationContentModel[];
}

export interface INavigationContentModel {
  _id?: string | mongoose.Types.ObjectId;
  langId: string | mongoose.Types.ObjectId;
  title?: string;
  url?: string;
}
