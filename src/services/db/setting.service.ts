import { Config } from "@configs/index";
import { settingObjectIdKeys } from "@constants/objectIdKeys/setting.objectIdKeys";
import { SettingProjectionKeys } from "@constants/settingProjections";
import { MongoDBHelpers } from "@library/mongodb/helpers";
import { VariableLibrary } from "@library/variable";
import { ArrayLibrary } from "@library/variable/array";
import { settingModel } from "@models/setting.model";
import type * as mongoose from "mongoose";
import type { ISettingModel } from "types/models/setting.model";
import type {
  ISettingAddParamService,
  ISettingGetParamService,
  ISettingGetResultService,
  ISettingUpdateContactFormParamService,
  ISettingUpdateECommerceParamService,
  ISettingUpdateGeneralParamService,
  ISettingUpdatePathParamService,
  ISettingUpdateSEOParamService,
  ISettingUpdateSocialMediaParamService,
} from "types/services/db/setting.service";

const get = async (params: ISettingGetParamService, withPasswordContactForm: boolean = false) => {
  const filters: mongoose.QueryFilter<ISettingModel> = {};
  let projection: mongoose.ProjectionType<ISettingModel> = { contactForms: 0 };

  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);
  const defaultLangId = MongoDBHelpers.convertToObjectId(Config.defaultLangId);

  if (params.projection) {
    switch (params.projection) {
      case SettingProjectionKeys.General:
        projection = {
          eCommerce: 0,
          socialMedia: 0,
          contactForms: 0,
          seoContents: 0,
        };
        break;
      case SettingProjectionKeys.SEO:
        projection = { seoContents: 1 };
        break;
      case SettingProjectionKeys.ContactForm:
        projection = { contactForms: 1 };
        break;
      case SettingProjectionKeys.ECommerce:
        projection = { eCommerce: 1 };
        break;
      case SettingProjectionKeys.SocialMedia:
        projection = { socialMedia: 1 };
        break;
      case SettingProjectionKeys.Path:
        projection = { paths: 1 };
        break;
    }
  }

  const query = settingModel.findOne(filters, projection);

  if (params.projection) {
    switch (params.projection) {
      case SettingProjectionKeys.SEO:
        query.populate("seoContents.lang");
        break;
      case SettingProjectionKeys.Path:
        query.populate("paths.contents.lang");
        break;
    }
  }

  const doc = await query.lean<ISettingGetResultService>().exec();

  if (doc) {
    if (Array.isArray(doc.seoContents)) {
      doc.seoContentAlternates = doc.seoContents.map((content) => ({
        langId: content.langId.toString(),
      }));

      doc.seoContents =
        ArrayLibrary.findSingle(doc.seoContents, "langId", params.langId) ??
        ArrayLibrary.findSingle(doc.seoContents, "langId", defaultLangId);
    }

    if (Array.isArray(doc.paths)) {
      doc.paths = doc.paths.map((path) => {
        if (Array.isArray(path.contents)) {
          path.contents =
            ArrayLibrary.findSingle(path.contents, "langId", params.langId) ??
            ArrayLibrary.findSingle(path.contents, "langId", defaultLangId);
        }
        return path;
      });
    }

    if (!withPasswordContactForm && doc.contactForms) {
      doc.contactForms.map((contactForm) => {
        delete contactForm.password;
        return contactForm;
      });
    }
  }

  return doc;
};

const add = async (params: ISettingAddParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  return (await settingModel.create(params)).toObject();
};

const updateGeneral = async (params: ISettingUpdateGeneralParamService) => {
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  let doc = await settingModel.findOne({}).exec();

  if (doc) {
    doc = Object.assign(doc, params);

    await doc.save();
  }

  return params;
};

const updateSEO = async (params: ISettingUpdateSEOParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  let doc = await settingModel.findOne({}).exec();

  if (doc) {
    if (params.seoContents) {
      let docSeoContent = ArrayLibrary.findSingle(
        doc.seoContents,
        "langId",
        params.seoContents.langId,
      );
      if (docSeoContent) {
        docSeoContent = Object.assign(docSeoContent, params.seoContents);
      } else {
        doc.seoContents.push(params.seoContents);
      }
      delete params.seoContents;
    }
    doc = Object.assign(doc, params);

    await doc.save();
  }

  return params;
};

const updateContactForm = async (params: ISettingUpdateContactFormParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  params.contactForms.map((contactForm) => {
    if (VariableLibrary.isEmpty(contactForm.password)) {
      delete contactForm.password;
    }
    return contactForm;
  });

  const doc = await settingModel.findOne({}).exec();

  if (doc) {
    for (const paramContactForm of params.contactForms) {
      let docContactForm = ArrayLibrary.findSingle(
        doc.contactForms,
        "_id",
        MongoDBHelpers.convertToObjectId(paramContactForm._id),
      );
      if (docContactForm) {
        docContactForm = Object.assign(docContactForm, paramContactForm);
      }
    }
    await doc.save();
  }

  return params;
};

const updateSocialMedia = async (params: ISettingUpdateSocialMediaParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  const doc = await settingModel.findOne({}).exec();

  if (doc) {
    doc.socialMedia = params.socialMedia;
    await doc.save();
  }

  return params;
};

const updateECommerce = async (params: ISettingUpdateECommerceParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  let doc = await settingModel.findOne({}).exec();

  if (doc) {
    doc = Object.assign(doc, params);
    await doc.save();
  }

  return params;
};

const updatePath = async (params: ISettingUpdatePathParamService) => {
  params = VariableLibrary.clearAllScriptTags(params);
  params = MongoDBHelpers.convertToObjectIdData(params, settingObjectIdKeys);

  const doc = await settingModel.findOne({}).exec();

  if (doc) {
    if (params.paths) {
      // Check delete
      doc.paths = doc.paths.filter(
        (path) => ArrayLibrary.indexOfKey(params.paths, "_id", path._id) > -1,
      );
      // Check Update
      for (const paramPath of params.paths) {
        for (const paramPathContent of paramPath.contents) {
          let docPath = ArrayLibrary.findSingle(doc.paths, "_id", paramPath._id);
          if (docPath) {
            let docPathContent = ArrayLibrary.findSingle(
              docPath.contents,
              "langId",
              paramPathContent.langId,
            );
            if (docPathContent) {
              docPathContent = Object.assign(docPathContent, paramPathContent);
            } else {
              docPath.contents.push(paramPathContent);
            }
            docPath = Object.assign(docPath, {
              ...paramPath,
              contents: docPath.contents,
            });
          } else {
            doc.paths.push({
              ...paramPath,
              contents: [paramPathContent],
            });
          }
        }
      }
    }

    await doc.save();
  }

  return params;
};

export const SettingService = {
  get: get,
  add: add,
  updateGeneral: updateGeneral,
  updateSEO: updateSEO,
  updateContactForm: updateContactForm,
  updateSocialMedia: updateSocialMedia,
  updateECommerce: updateECommerce,
  updatePath: updatePath,
};
