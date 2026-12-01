import mongoose from "mongoose";

export interface ILogModel {
  _id: string | mongoose.Types.ObjectId;
  url: string;
  method: string;
  ip: string;
  message?: string;
  userId?: string | mongoose.Types.ObjectId;
  params?: any;
  body?: any;
  query?: any;
}
