import { Config } from "@configs/index";
import { navigationObjectIdKeys } from "@constants/objectIdKeys/navigation.objectIdKeys";
import { PopulationSelects } from "@constants/populationSelects";
import { StatusId } from "@constants/status";
import { MongoDBHelpers } from "@library/mongodb/helpers";
import { VariableLibrary } from "@library/variable";
import { ArrayLibrary } from "@library/variable/array";
import { navigationModel } from "@models/navigation.model";
import type * as mongoose from "mongoose";
import type { INavigationModel } from "types/models/navigation.model";
import type {
  INavigationAddParamService,
  INavigationDeleteManyParamService,
  INavigationGetDetailedParamService,
  INavigationGetDetailedResultService,
  INavigationGetManyDetailedParamService,
  INavigationGetManyParamService,
  INavigationGetParamService,
  INavigationUpdateParamService,
  INavigationUpdateRankParamService,
  INavigationUpdateStatusManyParamService,
} from "types/services/db/navigation.service";

const transformContents = (doc: INavigationGetDetailedResultService, langId?: string) => {
  const defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (doc && Array.isArray(doc.contents)) {
    doc.contents =
      ArrayLibrary.findSingle(doc.contents, "langId", langId) ??
      ArrayLibrary.findSingle(doc.contents, "langId", defaultLangId);
  }
  return doc;
};

const authorPopulation = {
  path: ["author", "lastAuthor"].join(" "),
  select: PopulationSelects.author,
  options: { omitUndefined: true },
};

const get = async (params: INavigationGetParamService) => {
  let filters: mongoose.QueryFilter<INavigationModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);
  const _defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: params._id,
    };
  if (params.statusId)
    filters = {
      ...filters,
      statusId: params.statusId,
    };

  const query = navigationModel.findOne(filters);

  query.sort({ rank: "asc", _id: "desc" });

  const doc = await query.lean<INavigationModel>().exec();

  if (doc) {
    doc.contents = [];
  }

  return doc;
};

const getMany = async (params: INavigationGetManyParamService) => {
  let filters: mongoose.QueryFilter<INavigationModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);
  const _defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: { $in: params._id },
    };
  if (params.statusId)
    filters = {
      ...filters,
      statusId: params.statusId,
    };
  if (typeof params.isPrimary !== "undefined")
    filters = {
      ...filters,
      isPrimary: params.isPrimary,
    };
  if (typeof params.isSecondary !== "undefined")
    filters = {
      ...filters,
      isSecondary: params.isSecondary,
    };

  const query = navigationModel.find(filters);

  query.sort({ rank: "asc", _id: "desc" });

  const docs = await query.lean<INavigationModel[]>().exec();

  return docs.map((doc) => {
    doc.contents = [];

    return doc;
  });
};

const getDetailed = async (params: INavigationGetDetailedParamService) => {
  let filters: mongoose.QueryFilter<INavigationModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);
  const defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: params._id,
    };
  if (params.statusId)
    filters = {
      ...filters,
      statusId: params.statusId,
    };

  const query = navigationModel.findOne(filters);

  query.populate(authorPopulation);

  query.populate({
    path: "parent",
    select: PopulationSelects.navigation,
    transform: (doc) => transformContents(doc, params.langId),
  });

  query.populate({
    path: "contents.lang",
    match: {
      _id: params.langId ?? defaultLangId,
      statusId: StatusId.Active,
    },
  });

  query.sort({ rank: "asc", _id: "desc" });

  const doc = await query.lean<INavigationGetDetailedResultService>().exec();

  if (doc) {
    if (Array.isArray(doc.contents)) {
      doc.alternates = doc.contents.map((content) => ({
        langId: content.langId.toString(),
      }));

      const docContent =
        ArrayLibrary.findSingle(doc.contents, "langId", params.langId) ??
        ArrayLibrary.findSingle(doc.contents, "langId", defaultLangId);
      if (docContent) {
        doc.contents = docContent;
      }
    }
  }

  return doc;
};

const getManyDetailed = async (params: INavigationGetManyDetailedParamService) => {
  let filters: mongoose.QueryFilter<INavigationModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);
  const defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: { $in: params._id },
    };
  if (params.statusId)
    filters = {
      ...filters,
      statusId: params.statusId,
    };
  if (typeof params.isPrimary !== "undefined")
    filters = {
      ...filters,
      isPrimary: params.isPrimary,
    };
  if (typeof params.isSecondary !== "undefined")
    filters = {
      ...filters,
      isSecondary: params.isSecondary,
    };

  const query = navigationModel.find(filters);

  query.populate(authorPopulation);

  query.populate({
    path: "parent",
    select: PopulationSelects.navigation,
    transform: (doc) => transformContents(doc, params.langId),
  });

  query.populate({
    path: "contents.lang",
    match: {
      _id: params.langId ?? defaultLangId,
      statusId: StatusId.Active,
    },
  });

  query.sort({ rank: "asc", _id: "desc" });

  const docs = await query.lean<INavigationGetDetailedResultService[]>().exec();

  return docs.map((doc) => {
    if (Array.isArray(doc.contents)) {
      doc.alternates = doc.contents.map((content) => ({
        langId: content.langId.toString(),
      }));

      let docContent = ArrayLibrary.findSingle(doc.contents, "langId", params.langId);
      if (!docContent) {
        docContent = ArrayLibrary.findSingle(doc.contents, "langId", defaultLangId);
      }

      if (docContent) {
        doc.contents = docContent;
      }
    }

    return doc;
  });
};

const add = async (params: INavigationAddParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);

  return (await navigationModel.create(params)).toObject();
};

const update = async (params: INavigationUpdateParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);
  let filters: mongoose.QueryFilter<INavigationModel> = {};

  if (params._id) {
    filters = {
      _id: params._id,
    };
  }

  let doc = await navigationModel.findOne(filters).exec();

  if (doc) {
    if (params.contents) {
      for (const paramContent of params.contents) {
        let docContent = ArrayLibrary.findSingle(doc.contents, "langId", paramContent.langId);
        if (docContent) {
          docContent = Object.assign(docContent, paramContent);
        } else {
          doc.contents.push(paramContent);
        }
      }

      delete params.contents;
    }

    doc = Object.assign(doc, params);

    await doc.save();
  }

  return {
    _id: doc?._id,
    lastAuthorId: doc?.lastAuthorId,
  };
};

const updateRank = async (params: INavigationUpdateRankParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);

  let filters: mongoose.QueryFilter<INavigationModel> = {};

  if (params._id) {
    filters = {
      ...filters,
      _id: params._id,
    };
  }

  const doc = await navigationModel.findOne(filters).exec();

  if (doc) {
    doc.rank = params.rank;
    doc.lastAuthorId = params.lastAuthorId;

    await doc.save();
  }

  return {
    _id: doc?._id,
    rank: doc?.rank,
    lastAuthorId: doc?.lastAuthorId,
  };
};

const updateStatusMany = async (params: INavigationUpdateStatusManyParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);

  let filters: mongoose.QueryFilter<INavigationModel> = {};

  if (params._id) {
    filters = {
      ...filters,
      _id: { $in: params._id },
    };
  }

  const docs = await navigationModel.find(filters).exec();

  return await Promise.all(
    docs.map(async (doc) => {
      doc.statusId = params.statusId;
      doc.lastAuthorId = params.lastAuthorId;

      await doc.save();

      return {
        _id: doc._id,
        statusId: doc.statusId,
        lastAuthorId: doc.lastAuthorId,
      };
    }),
  );
};

const deleteMany = async (params: INavigationDeleteManyParamService) => {
  params = MongoDBHelpers.convertToObjectIdData(params, navigationObjectIdKeys);

  let filters: mongoose.QueryFilter<INavigationModel> = {};

  filters = {
    ...filters,
    _id: { $in: params._id },
  };

  return (await navigationModel.deleteMany(filters).exec()).deletedCount;
};

export const NavigationService = {
  get: get,
  getMany: getMany,
  getDetailed: getDetailed,
  getManyDetailed: getManyDetailed,
  add: add,
  update: update,
  updateRank: updateRank,
  updateStatusMany: updateStatusMany,
  deleteMany: deleteMany,
};
