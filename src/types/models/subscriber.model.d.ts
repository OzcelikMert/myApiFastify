import mongoose from "mongoose";

export interface ISubscriberModel {
  _id: string | mongoose.Types.ObjectId;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}
