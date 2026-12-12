import { Config } from "@configs/index";
import { MongoDBHelpers } from "@library/mongodb/helpers";
import mongoose from "mongoose";

type ILangContent = {
  langId: string | mongoose.Types.ObjectId;
};

const getWithFallBack = <T extends ILangContent>(
  contents: T[],
  langId?: string | mongoose.Types.ObjectId,
  defaultLangId?: string | mongoose.Types.ObjectId,
): T[] => {
  defaultLangId = defaultLangId || MongoDBHelpers.convertToObjectId(Config.defaultLangId);
  let content;

  for (const item of contents) {
    if (item.langId.toString() === langId?.toString()) {
      content = item;
      break;
    }

    if (item.langId.toString() === defaultLangId?.toString()) {
      content = item;
      if(!langId) break;
    }
  }

  return content ? [content] : [];
};

export const ContentUtils = {
  getWithFallBack,
};
