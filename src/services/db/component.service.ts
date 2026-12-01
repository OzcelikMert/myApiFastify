import { Config } from "@configs/index";
import { ComponentTypeId } from "@constants/componentTypes";
import { componentObjectIdKeys } from "@constants/objectIdKeys/component.objectIdKeys";
import { PopulationSelects } from "@constants/populationSelects";
import { StatusId } from "@constants/status";
import { MongoDBHelpers } from "@library/mongodb/helpers";
import { VariableLibrary } from "@library/variable";
import { ArrayLibrary } from "@library/variable/array";
import { componentModel } from "@models/component.model";
import type * as mongoose from "mongoose";
import type { IComponentModel } from "types/models/component.model";
import type {
  IComponentAddParamService,
  IComponentDeleteManyParamService,
  IComponentGetDetailedParamService,
  IComponentGetDetailedResultService,
  IComponentGetManyDetailedParamService,
  IComponentGetManyParamService,
  IComponentGetParamService,
  IComponentUpdateParamService,
} from "types/services/db/component.service";

const authorPopulation = {
  path: ["author", "lastAuthor"].join(" "),
  select: PopulationSelects.author,
  options: { omitUndefined: true },
};

const get = async (params: IComponentGetParamService) => {
  let filters: mongoose.QueryFilter<IComponentModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);
  const _defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: params._id,
    };
  if (params.key)
    filters = {
      ...filters,
      key: params.key,
    };

  const query = componentModel.findOne(filters);

  query.sort({ rank: "asc", _id: "desc" });

  const doc = await query.lean<IComponentModel>().exec();

  if (doc) {
    for (const docElement of doc.elements) {
      docElement.contents = [];
    }
  }

  return doc;
};

const getMany = async (params: IComponentGetManyParamService) => {
  let filters: mongoose.QueryFilter<IComponentModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);
  const _defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: params._id,
    };
  if (params.key)
    filters = {
      ...filters,
      key: { $in: params.key },
    };
  if (params.typeId)
    filters = {
      ...filters,
      typeId: params.typeId,
    };

  const query = componentModel.find(filters);

  query.sort({ rank: "asc", _id: "desc" });

  const docs = await query.lean<IComponentModel[]>().exec();

  return docs.map((doc) => {
    for (const docElement of doc.elements) {
      docElement.contents = [];
    }

    return doc;
  });
};

const getDetailed = async (params: IComponentGetDetailedParamService) => {
  let filters: mongoose.QueryFilter<IComponentModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);
  const defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: params._id,
    };
  if (params.key)
    filters = {
      ...filters,
      key: params.key,
    };

  const query = componentModel.findOne(filters);

  query.populate(authorPopulation);

  query.populate({
    path: "elements.contents.lang",
    match: {
      _id: params.langId ?? defaultLangId,
      statusId: StatusId.Active,
    },
  });

  query.sort({ rank: "asc", _id: "desc" });

  const doc = await query.lean<IComponentGetDetailedResultService>().exec();

  if (doc) {
    for (const docElement of doc.elements) {
      if (Array.isArray(docElement.contents)) {
        docElement.alternates = docElement.contents.map((content) => ({
          langId: content.langId.toString(),
        }));

        docElement.contents =
          ArrayLibrary.findSingle(docElement.contents, "langId", params.langId) ??
          ArrayLibrary.findSingle(docElement.contents, "langId", defaultLangId);
      }
    }
  }

  return doc;
};

const getManyDetailed = async (params: IComponentGetManyDetailedParamService) => {
  let filters: mongoose.QueryFilter<IComponentModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);
  const defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params._id)
    filters = {
      ...filters,
      _id: params._id,
    };
  if (params.key)
    filters = {
      ...filters,
      key: { $in: params.key },
    };
  if (params.typeId)
    filters = {
      ...filters,
      typeId: params.typeId,
    };

  const query = componentModel.find(filters);

  query.populate(authorPopulation);

  query.populate({
    path: "elements.contents.lang",
    match: {
      _id: params.langId ?? defaultLangId,
      statusId: StatusId.Active,
    },
  });

  if (!params.withCustomSort) {
    query.sort({ rank: "asc", _id: "desc" });
  }

  const docs = await query.lean<IComponentGetDetailedResultService[]>().exec();

  return docs.map((doc) => {
    for (const docElement of doc.elements) {
      if (Array.isArray(docElement.contents)) {
        docElement.alternates = docElement.contents.map((content) => ({
          langId: content.langId.toString(),
        }));

        docElement.contents =
          ArrayLibrary.findSingle(docElement.contents, "langId", params.langId) ??
          ArrayLibrary.findSingle(docElement.contents, "langId", defaultLangId);
        if (docElement.contents) {
          if (!params.withContent) {
            delete docElement.contents?.content;
          }
        }
      }
    }

    return doc;
  });
};

const add = async (params: IComponentAddParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);

  return (await componentModel.create(params)).toObject();
};

const update = async (params: IComponentUpdateParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);

  let filters: mongoose.QueryFilter<IComponentModel> = {};

  if (params._id) {
    filters = {
      _id: params._id,
    };
  }

  let doc = await componentModel.findOne(filters).exec();

  if (doc) {
    if (params.elements) {
      // Check delete
      doc.elements = doc.elements.filter(
        (docElement) =>
          params.elements && ArrayLibrary.indexOfKey(params.elements, "_id", docElement._id) > -1,
      );
      // Check Update
      for (const paramElement of params.elements) {
        let docElement = ArrayLibrary.findSingle(doc.elements, "_id", paramElement._id);
        if (docElement) {
          for (const paramElementContent of paramElement.contents) {
            let docElementContent = ArrayLibrary.findSingle(
              docElement.contents,
              "langId",
              paramElementContent.langId,
            );
            if (docElementContent) {
              docElementContent = Object.assign(docElementContent, paramElementContent);
            } else {
              docElement.contents.push(paramElementContent);
            }
          }

          docElement = Object.assign(docElement, {
            ...paramElement,
            contents: docElement.contents,
          });
        } else {
          doc.elements.push({
            ...paramElement,
            contents: paramElement.contents,
          });
        }
      }
      delete params.elements;
    }

    doc = Object.assign(doc, params);

    await doc.save();
  }

  return params;
};

const deleteMany = async (params: IComponentDeleteManyParamService) => {
  let filters: mongoose.QueryFilter<IComponentModel> = {};
  params = MongoDBHelpers.convertToObjectIdData(params, componentObjectIdKeys);

  filters = {
    ...filters,
    _id: { $in: params._id },
  };

  return (await componentModel.deleteMany(filters).exec()).deletedCount;
};

export const ComponentService = {
  get: get,
  getMany: getMany,
  getDetailed: getDetailed,
  getManyDetailed: getManyDetailed,
  add: add,
  update: update,
  deleteMany: deleteMany,
};
