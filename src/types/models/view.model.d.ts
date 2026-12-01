import mongoose from "mongoose";

export interface IViewModel {
  _id: string | mongoose.Types.ObjectId;
  url: string;
  langId: string | mongoose.Types.ObjectId;
  ip: string;
  country: string;
  city: string;
  region: string;
}
