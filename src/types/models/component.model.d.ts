import { ComponentTypeId } from "@constants/componentTypes";
import { ElementTypeId } from "@constants/elementTypes";
import mongoose from "mongoose";

export interface IComponentModel {
  _id?: mongoose.Types.ObjectId | string;
  authorId: mongoose.Types.ObjectId | string;
  lastAuthorId: mongoose.Types.ObjectId | string;
  typeId: ComponentTypeId;
  title: string;
  key: string;
  elements: IComponentElementModel[];
}

export interface IComponentElementModel {
  _id?: mongoose.Types.ObjectId | string;
  key: string;
  typeId: ElementTypeId;
  title: string;
  rank: number;
  contents: IComponentElementContentModel[];
}

export interface IComponentElementContentModel {
  _id?: mongoose.Types.ObjectId | string;
  langId: mongoose.Types.ObjectId | string;
  content?: string;
  url?: string;
}
