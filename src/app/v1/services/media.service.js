const MediaModel = require("../models/media.model");
const MediaConstant = require("../../../constants/media.constant");
const {
  getFileTypeFromMime,
  generateObjectId,
  getFolderByFileType,
} = require("../../../utils/generateObjectId.util");
const { buildObjectName } = require("../../../utils/buildObjectName.ultil");

class MediaService {
  static async uploadSingleFile(req) {
    const file = req.file;

    if (!file) {
      throw new Error("No file uploaded");
    }

    const bucketName = MediaConstant.BucketName;
    const {
      originalname: originalName, // Lấy 'originalname' gán vào biến 'originalName'
      buffer: fileBuffer, // Lấy 'buffer' gán vào biến 'fileBuffer'
      mimetype: mimeType, // Lấy 'mimetype' gán vào biến 'mimeType'
      size,
    } = file;
    const { objectName, objectId, folderName, fileType, extension, envFolder } =
      buildObjectName(originalName, mimeType);

    const metaData = {
      objectId,
      fileType,
      originalName,
      mimeType,
    };
    await MediaModel.uploadObject({
      bucketName,
      objectName,
      fileBuffer,
      mimeType,
      metaData,
    });
    return {
      id: objectId,
      path: objectName,
      type: fileType,
      contentType: mimeType,
      size: size,
      originalName: originalName,
      bucket: bucketName,
      folder: folderName,
      environment: envFolder,
    };
  }

  static async uploadMultipleFiles(req) {
    const files = req.files;

    if (!files || files.length === 0) {
      throw new Error("No files uploaded");
    }

    const bucketName = MediaConstant.BucketName;

    const uploadTasks = files.map(async (file) => {
      const {
        originalname: originalName, // Lấy 'originalname' gán vào biến 'originalName'
        buffer: fileBuffer, // Lấy 'buffer' gán vào biến 'fileBuffer'
        mimetype: mimeType, // Lấy 'mimetype' gán vào biến 'mimeType'
        size,
      } = file;
      const {
        objectName,
        objectId,
        folderName,
        fileType,
        extension,
        envFolder,
      } = buildObjectName(originalName, mimeType);

      const metaData = {
        objectId,
        fileType,
        originalName,
        mimeType,
      };
      await MediaModel.uploadObject({
        bucketName,
        objectName,
        fileBuffer,
        mimeType,
        metaData,
      });
      return {
        id: objectId,
        path: objectName,
        type: fileType,
        contentType: mimeType,
        size: size,
        originalName: originalName,
        bucket: bucketName,
        folder: folderName,
        environment: envFolder,
      };
    });
    const results = await Promise.all(uploadTasks);
    return results;
  }

  static async downloadFile(bucketName, objectName) {
    if (!bucketName || !objectName) {
      throw new Error("Bucket name and object name are required");
    }

    return MediaModel.downloadObject(bucketName, objectName);
  }

  static async getObjectUrl(bucketName, objectName) {
    if (!bucketName || !objectName) {
      throw new Error("Bucket name and object name are required");
    }

    return MediaModel.getObjectUrl(bucketName, objectName, 60);
  }

  static async getObjectInfo(bucketName, objectName) {
    if (!bucketName || !objectName) {
      throw new Error("Bucket name and object name are required");
    }

    return MediaModel.getObjectInfo(bucketName, objectName);
  }

  static async deleteObject(bucketName, objectName) {
    if (!bucketName || !objectName) {
      throw new Error("Bucket name and object name are required");
    }

    return MediaModel.deleteObject(bucketName, objectName);
  }

  static async deleteObjects(bucketName, objectNames) {
    if (!bucketName || !objectNames || objectNames.length === 0) {
      throw new Error("Bucket name and object names are required");
    }

    return MediaModel.deleteObjects(bucketName, objectNames);
  }
}

module.exports = MediaService;
