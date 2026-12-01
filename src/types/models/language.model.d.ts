import { StatusId } from "@constants/status";
import mongoose from "mongoose";

export interface ILanguageModel {
  _id: string | mongoose.Types.ObjectId;
  title: string;
  image: string;
  shortKey: string;
  locale: string;
  statusId: StatusId;
  rank: number;
  isDefault: boolean;
  authorId: string | mongoose.Types.ObjectId;
  lastAuthorId: string | mongoose.Types.ObjectId;
}
