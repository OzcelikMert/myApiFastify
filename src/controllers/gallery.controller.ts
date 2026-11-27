import fs from "node:fs";
import path from "node:path";
import { GalleryTypeId } from "@constants/galleryTypeId";
import { UserRoleId } from "@constants/userRoles";
import { ApiErrorCodes } from "@library/api/errorCodes";
import { ApiResult } from "@library/api/result";
import { ApiStatusCodes } from "@library/api/statusCodes";
import { DateLibrary, DateMask } from "@library/variable/date";
import { SecureUtil } from "@utils/secure.util";
import type { IGalleryDeleteManySchema, IGalleryGetManySchema } from "@schemas/gallery.schema";
import { GalleryService } from "@services/db/gallery.service";
import { PathUtil } from "@utils/path.util";
import { PermissionUtil } from "@utils/permission.util";
import type { FastifyReply, FastifyRequest } from "fastify";
import multer from "fastify-multer";
import sharp from "sharp";
import type { IGalleryModel } from "types/models/gallery.model";
import type {
  IGalleryGetDetailedResultService,
  IGalleryImageProperties,
} from "types/services/db/gallery.service";
import { MathLibrary } from "@library/variable/math";

const upload: any = multer({
  storage: multer.memoryStorage(),
  fileFilter: (_req, file, cb: any) => {
    const ext = path.extname(file.originalname)?.replace(".", "");
    const filter = ["jpg", "jpeg", "png", "gif"];
    if (filter.includes(ext)) {
      cb(null, true);
    } else {
      cb("Only Images Are Allow", false);
    }
  },
}).single("image");

async function getImageProperties(name: string) {
  return new Promise<IGalleryImageProperties>((resolve) => {
    fs.stat(path.resolve(PathUtil.getUploadPaths().Images, name), (_err, stats) => {
      const sizeKB = Number((stats.size / 1024).toFixed(2));
      const sizeMB = Number((stats.size / (1024 * 1024)).toFixed(2));
      resolve({
        sizeKB,
        sizeMB,
      });
    });
  });
}

const getManyImage = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<IGalleryGetDetailedResultService[]>(req, reply, async (apiResult) => {
    const reqData = req as IGalleryGetManySchema;
    apiResult.data = [];

    const gallery = await GalleryService.getManyDetailed({
      ...reqData.query,
      ...(!PermissionUtil.checkPermissionRoleRank(req.sessionAuth!.user!.roleId, UserRoleId.Editor)
        ? { authorId: req.sessionAuth!.user!.userId.toString() }
        : {}),
    });

    for (const item of gallery) {
      apiResult.data.push({
        ...item,
      });
    }
  });
};

const addImage = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<IGalleryModel[]>(req, reply, async (apiResult) => {
    apiResult.data = [];

    function newName() {
      const timestamp = DateLibrary.getStringWithMask(new Date(), DateMask.UNIFIED_ALL);
      return `${timestamp}-${MathLibrary.randomCustom(1, 999999)}.webp`;
    }

    await new Promise((resolve) => {
      upload(req, reply, async (err: any) => {
        if (err) {
          console.log(err);
          apiResult.status = false;
          apiResult.setErrorCode = ApiErrorCodes.uploadError;
          apiResult.setStatusCode = ApiStatusCodes.badRequest;
          apiResult.message = JSON.stringify(err);
          resolve(1);
          return;
        }

        try {
          let name = newName();
          while (fs.existsSync(path.resolve(PathUtil.getUploadPaths().Images, newName()))) {
            name = newName();
          }

          const file = (req as any).file;
          if (file) {
            const buffer = file.buffer;
            const data = await sharp(buffer, { animated: true })
              .webp({ quality: 80, force: true, loop: 0 })
              .toBuffer();

            await new Promise<number>((resolveCreate) => {
              fs.createWriteStream(path.resolve(PathUtil.getUploadPaths().Images, name)).write(
                data,
                () => {
                  resolveCreate(0);
                },
              );
            });

            const imageProperties = await getImageProperties(name);

            const insertedData = await GalleryService.add({
              oldName: file.originalname,
              name: name,
              authorId: req.sessionAuth!.user!.userId,
              typeId: GalleryTypeId.Image,
              sizeKB: imageProperties.sizeKB,
              sizeMB: imageProperties.sizeMB,
            });

            if (insertedData) {
              apiResult.data?.push({
                ...insertedData,
              });
            }
          }
        } catch (e) {
          apiResult.status = false;
          apiResult.setErrorCode = ApiErrorCodes.uploadError;
          apiResult.setStatusCode = ApiStatusCodes.badRequest;
          apiResult.message = JSON.stringify(e);
          console.log(e);
        } finally {
          resolve(1);
        }
      });
    });
  });
};

const deleteManyImage = async (req: FastifyRequest, reply: FastifyReply) => {
  await SecureUtil.apiResponser<string[]>(req, reply, async (apiResult) => {
    const reqData = req as IGalleryDeleteManySchema;
    apiResult.data = [];

    const galleryItems = await GalleryService.getMany({
      _id: reqData.body._id,
    });

    await new Promise((resolve) => {
      galleryItems.forEach((galleryItem) => {
        if (fs.existsSync(path.resolve(PathUtil.getUploadPaths().Images, galleryItem.name))) {
          fs.unlinkSync(path.resolve(PathUtil.getUploadPaths().Images, galleryItem.name));
          fs.close(0);
          apiResult.data.push(galleryItem.name);
        }
      });
      resolve(0);
    });

    await GalleryService.deleteMany({
      ...reqData.body,
    });
  });
};

export const GalleryController = {
  getManyImage: getManyImage,
  addImage: addImage,
  deleteManyImage: deleteManyImage,
};
