import { StatusId } from "@constants/status";
import { ObjectId } from "mongoose";

export interface ILanguageModel {
  _id: string | ObjectId;
  title: string;
  image: string;
  shortKey: string;
  locale: string;
  statusId: StatusId;
  rank: number;
  isDefault: boolean;
  authorId: string | ObjectId;
  lastAuthorId: string | ObjectId;
}
