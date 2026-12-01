import { StatusId } from "@constants/status";
import { INavigationContentModel, INavigationModel } from "types/models/navigation.model";
import { IUserPopulateService } from "types/services/db/user.service";

export interface INavigationPopulateService {
  _id: string;
  contents: INavigationContentModel | INavigationContentModel[];
}

export interface INavigationAlternateService {
  langId: string;
}

export type INavigationGetDetailedResultService = {
  author?: IUserPopulateService;
  lastAuthor?: IUserPopulateService;
  parent?: INavigationPopulateService;
  contents?: INavigationContentModel | INavigationContentModel[];
  alternates?: INavigationAlternateService[];
} & Omit<INavigationModel, "contents">;

export interface INavigationGetParamService {
  _id?: string;
  langId?: string;
  statusId?: StatusId;
}

export interface INavigationGetManyParamService {
  _id?: string[];
  langId?: string;
  statusId?: StatusId;
  isPrimary?: boolean;
  isSecondary?: boolean;
}

export interface INavigationGetDetailedParamService {
  _id?: string;
  langId?: string;
  statusId?: StatusId;
}

export interface INavigationGetManyDetailedParamService {
  _id?: string[];
  langId?: string;
  statusId?: StatusId;
  isPrimary?: boolean;
  isSecondary?: boolean;
}

export type INavigationAddParamService = {
  isPrimary?: boolean;
  isSecondary?: boolean;
} & Omit<INavigationModel, "_id" | "isPrimary" | "isSecondary">;

export type INavigationUpdateParamService = {
  _id: string;
  contents?: Omit<INavigationContentModel, "_id">[];
} & Omit<INavigationAddParamService, "authorId" | "contents">;

export type INavigationUpdateRankParamService = {
  _id: string;
  rank: number;
  lastAuthorId: string;
};

export type INavigationUpdateStatusManyParamService = {
  _id: string[];
  statusId: StatusId;
  lastAuthorId: string;
};

export interface INavigationDeleteManyParamService {
  _id: string[];
}
