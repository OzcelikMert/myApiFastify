import { GalleryTypeId } from "@constants/galleryTypeId";
import { ObjectId } from "mongoose";

export interface IGalleryModel {
  _id?: string | ObjectId;
  name: string;
  oldName: string;
  typeId: GalleryTypeId;
  authorId: string | ObjectId;
  sizeKB: number;
  sizeMB: number;
  createdAt?: string;
  updatedAt?: string;
}
