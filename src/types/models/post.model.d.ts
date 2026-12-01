import { AttributeTypeId } from "@constants/attributeTypes";
import { PageTypeId } from "@constants/pageTypes";
import { PostTypeId } from "@constants/postTypes";
import { ProductTypeId } from "@constants/productTypes";
import { StatusId } from "@constants/status";
import mongoose from "mongoose";

export interface IPostModel {
  _id: string | mongoose.Types.ObjectId;
  parentId?: string | mongoose.Types.ObjectId;
  typeId: PostTypeId;
  statusId: StatusId;
  pageTypeId?: PageTypeId;
  authorId: string | mongoose.Types.ObjectId;
  lastAuthorId: string | mongoose.Types.ObjectId;
  authors?: string[] | mongoose.Types.ObjectId[];
  dateStart?: Date | string;
  rank: number;
  isFixed?: boolean;
  categories?: string[] | mongoose.Types.ObjectId[];
  components?: string[] | mongoose.Types.ObjectId[];
  tags?: string[] | mongoose.Types.ObjectId[];
  contents: IPostContentModel[];
  beforeAndAfter?: IPostBeforeAndAfterModel;
  eCommerce?: IPostECommerceModel;
  similarItems?: string[] | mongoose.Types.ObjectId[];
  isNoIndex?: boolean;
  updatedAt?: string;
  createdAt?: string;
}

export interface IPostContentModel {
  _id?: string | mongoose.Types.ObjectId;
  langId: string | mongoose.Types.ObjectId;
  image?: string;
  icon?: string;
  title?: string;
  content?: string;
  shortContent?: string;
  url?: string;
  views?: number;
  buttons?: IPostContentButtonModel[];
}

export interface IPostBeforeAndAfterModel {
  imageBefore: string;
  imageAfter: string;
  images: string[];
}

export interface IPostContentButtonModel {
  _id?: string | mongoose.Types.ObjectId;
  title: string;
  url?: string;
}

export interface IPostECommerceModel {
  typeId: ProductTypeId;
  images: string[];
  pricing?: IPostECommercePricingModel;
  inventory?: IPostECommerceInventoryModel;
  shipping?: IPostECommerceShippingModel;
  attributes?: IPostECommerceAttributeModel[];
  variations?: IPostECommerceVariationModel[];
  defaultVariationOptions?: IPostECommerceVariationOptionModel[];
}

export interface IPostECommercePricingModel {
  taxRate: number;
  taxExcluded: number;
  taxIncluded: number;
  compared: number;
  shipping: number;
}

export interface IPostECommerceInventoryModel {
  sku: string;
  isManageStock: boolean;
  quantity: number;
}

export interface IPostECommerceShippingModel {
  width: string;
  height: string;
  depth: string;
  weight: string;
}

export interface IPostECommerceAttributeModel {
  _id?: string | mongoose.Types.ObjectId;
  attributeTermId: string | mongoose.Types.ObjectId;
  variationTerms: string[] | mongoose.Types.ObjectId[];
  typeId: AttributeTypeId;
}

export interface IPostECommerceVariationModel {
  _id?: string | mongoose.Types.ObjectId;
  options: IPostECommerceVariationOptionModel[];
  productId: string | mongoose.Types.ObjectId;
}

export interface IPostECommerceVariationOptionModel {
  _id?: string | mongoose.Types.ObjectId;
  attributeId: string | mongoose.Types.ObjectId;
  variationTermId: string | mongoose.Types.ObjectId;
}
