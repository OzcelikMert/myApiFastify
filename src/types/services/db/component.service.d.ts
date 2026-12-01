import { ComponentTypeId } from "@constants/componentTypes";
import {
  IComponentElementContentModel,
  IComponentElementModel,
  IComponentModel,
} from "types/models/component.model";
import { IUserPopulateService } from "types/services/db/user.service";

export interface IComponentAlternateService {
  langId: string;
}

export type IComponentGetDetailedResultServiceElement = {
  contents?: IComponentElementContentModel | IComponentElementContentModel[];
  alternates?: IComponentAlternateService[];
} & Omit<IComponentElementModel, "contents">;

export type IComponentGetDetailedResultService = {
  author?: IUserPopulateService;
  lastAuthor?: IUserPopulateService;
  elements: IComponentGetDetailedResultServiceElement[];
} & Omit<IComponentModel, "elements">;

export interface IComponentGetParamService {
  _id?: string;
  key?: string;
  langId?: string;
}

export interface IComponentGetManyParamService {
  _id?: string[];
  key?: string[];
  langId?: string;
  typeId?: ComponentTypeId;
}

export interface IComponentGetDetailedParamService {
  _id?: string;
  key?: string;
  langId?: string;
}

export interface IComponentGetManyDetailedParamService {
  _id?: string[];
  key?: string[];
  langId?: string;
  typeId?: ComponentTypeId;
  withContent?: boolean;
  withCustomSort?: boolean;
}

export type IComponentAddParamService = Omit<IComponentModel, "_id">;

export type IComponentUpdateParamService = {
  _id: string;
  elements?: IComponentElementModel[];
} & Omit<IComponentAddParamService, "authorId" | "elements">;

export interface IComponentDeleteManyParamService {
  _id: string[];
}
