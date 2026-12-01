import { CurrencyId } from "@constants/currencyTypes";
import mongoose from "mongoose";

export interface ISettingModel {
  _id: string | mongoose.Types.ObjectId;
  icon?: string;
  logo?: string;
  logoTwo?: string;
  head?: string;
  script?: string;
  googleAnalyticURL?: string;
  seoContents: ISettingSeoContentModel[];
  contact?: ISettingContactModel;
  contactForms: ISettingContactFormModel[];
  socialMedia: ISettingSocialMediaModel[];
  eCommerce?: ISettingECommerceModel;
  paths: ISettingPathModel[];
}

export interface ISettingECommerceModel {
  currencyId: CurrencyId;
}

export interface ISettingContactModel {
  email?: string;
  phone?: string;
  address?: string;
  addressMap?: string;
}

export interface ISettingSocialMediaModel {
  _id?: string | mongoose.Types.ObjectId;
  key: string;
  title: string;
  url: string;
}

export interface ISettingContactFormModel {
  _id?: string | mongoose.Types.ObjectId;
  name: string;
  key: string;
  title: string;
  targetEmail: string;
  email: string;
  password?: string;
  host: string;
  port: number;
  hasSSL: boolean;
}

export interface ISettingSeoContentModel {
  _id?: string | mongoose.Types.ObjectId;
  langId: string | mongoose.Types.ObjectId;
  title?: string;
  content?: string;
  tags?: string[];
}

export interface ISettingPathModel {
  _id?: string | mongoose.Types.ObjectId;
  title: string;
  key: string;
  path: string;
  contents: ISettingPathContentModel[];
}

export interface ISettingPathContentModel {
  _id?: string | mongoose.Types.ObjectId;
  langId: string | mongoose.Types.ObjectId;
  asPath: string;
}
