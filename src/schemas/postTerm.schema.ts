import { PostTermTypeId } from "@constants/postTermTypes";
import { PostTypeId } from "@constants/postTypes";
import { StatusId } from "@constants/status";
import { ZodUtil } from "@utils/zod.util";
import { array, number, object, string, z } from "zod";

const schemaContent = object({
  langId: string().min(1),
  title: string().min(3),
  shortContent: string().optional(),
  image: string().optional(),
  url: string().optional(),
});

const schema = object({
  postTypeId: z.enum(PostTypeId),
  typeId: z.enum(PostTermTypeId),
  statusId: z.enum(StatusId),
  parentId: string().optional(),
  rank: number().default(0),
  contents: array(schemaContent),
});

const getWithIdSchema = object({
  params: object({
    _id: string().min(1),
  }),
  query: object({
    postTypeId: ZodUtil.convertToNumber(z.enum(PostTypeId)),
    typeId: ZodUtil.convertToNumber(z.enum(PostTermTypeId)),
    statusId: ZodUtil.convertToNumber(z.enum(StatusId)).optional(),
    langId: string().optional(),
  }),
});

const getManySchema = object({
  query: object({
    _id: ZodUtil.convertToArray(array(string().min(1))).optional(),
    typeId: ZodUtil.convertToArray(
      array(ZodUtil.convertToNumber(z.enum(PostTermTypeId))),
    ).optional(),
    postTypeId: ZodUtil.convertToNumber(z.enum(PostTypeId)),
    statusId: ZodUtil.convertToNumber(z.enum(StatusId)).optional(),
    withPostCount: z.coerce.boolean().optional(),
    langId: string().optional(),
    title: string().optional(),
    count: z.coerce.number().optional(),
    page: z.coerce.number().optional(),
  }),
});

const getWithURLSchema = object({
  params: object({
    url: string().min(1),
  }),
  query: object({
    postTypeId: ZodUtil.convertToNumber(z.enum(PostTypeId)),
    typeId: ZodUtil.convertToNumber(z.enum(PostTermTypeId)),
    statusId: ZodUtil.convertToNumber(z.enum(StatusId)).optional(),
    langId: string().optional(),
  }),
});

const postSchema = object({
  body: schema,
});

const putWithIdSchema = object({
  params: object({
    _id: string().min(1),
  }),
  body: schema,
});

const putStatusManySchema = object({
  body: object({
    postTypeId: z.enum(PostTypeId),
    typeId: z.enum(PostTermTypeId),
    statusId: z.enum(StatusId),
    _id: array(string().min(1)).min(1),
  }),
});

const putRankWithIdSchema = object({
  params: object({
    _id: string().min(1),
  }),
  body: object({
    postTypeId: z.enum(PostTypeId),
    typeId: z.enum(PostTermTypeId),
    rank: number().min(0),
  }),
});

const putViewWithIdSchema = object({
  params: object({
    _id: string().min(1),
  }),
  body: object({
    postTypeId: z.enum(PostTypeId),
    typeId: z.enum(PostTermTypeId),
    langId: string().optional(),
    url: string().optional(),
  }),
});

const deleteManySchema = object({
  body: object({
    postTypeId: z.enum(PostTypeId),
    typeId: z.enum(PostTermTypeId),
    _id: array(string().min(1)).min(1),
  }),
});

export type IPostTermGetWithIdSchema = z.infer<typeof getWithIdSchema>;
export type IPostTermGetManySchema = z.infer<typeof getManySchema>;
export type IPostTermGetWithURLSchema = z.infer<typeof getWithURLSchema>;
export type IPostTermPostSchema = z.infer<typeof postSchema>;
export type IPostTermPutWithIdSchema = z.infer<typeof putWithIdSchema>;
export type IPostTermPutStatusManySchema = z.infer<typeof putStatusManySchema>;
export type IPostTermPutRankWithIdSchema = z.infer<typeof putRankWithIdSchema>;
export type IPostTermPutViewWithIdSchema = z.infer<typeof putViewWithIdSchema>;
export type IPostTermDeleteManySchema = z.infer<typeof deleteManySchema>;

export const PostTermSchema = {
  getWithId: getWithIdSchema,
  getMany: getManySchema,
  getWithURL: getWithURLSchema,
  post: postSchema,
  putWithId: putWithIdSchema,
  putStatusMany: putStatusManySchema,
  putRankWithId: putRankWithIdSchema,
  putViewWithId: putViewWithIdSchema,
  deleteMany: deleteManySchema,
};
