import { GalleryTypeId } from "@constants/galleryTypeId";
import mongoose from "mongoose";

export interface IGalleryModel {
  _id?: string | mongoose.Types.ObjectId;
  name: string;
  oldName: string;
  typeId: GalleryTypeId;
  authorId: string | mongoose.Types.ObjectId;
  sizeKB: number;
  sizeMB: number;
  createdAt?: string;
  updatedAt?: string;
}
