const minioClient = require("../../../db/init.minio");

class MediaModel {
  static async uploadObject({
    bucketName,
    objectName,
    fileBuffer,
    mimeType,
    metaData = {},
  }) {
    return await minioClient.putObject(
      bucketName,
      objectName,
      fileBuffer,
      fileBuffer.length,
      {
        "Content-Type": mimeType,
        ...metaData, // MinIO SDK hỗ trợ truyền thẳng metadata vào đây
      },
    );
  }

  static async uploadObjects(bucketName, objects) {
    const results = await Promise.all(
      objects.map((item) =>
        this.uploadObject({
          bucketName,
          objectName: item.objectName,
          fileBuffer: item.fileBuffer,
          mimeType: item.mimeType,
          metadata: item.metadata,
        }),
      ),
    );

    return results;
  }

  static async downloadObject(bucketName, objectName) {
    return minioClient.getObject(bucketName, objectName);
  }

  static async getObjectUrl(bucketName, objectName, expirySeconds = 60) {
    return minioClient.presignedGetObject(
      bucketName,
      objectName,
      expirySeconds,
    );
  }

  static async getObjectInfo(bucketName, objectName) {
    return minioClient.statObject(bucketName, objectName);
  }

  static async deleteObject(bucketName, objectName) {
    await minioClient.removeObject(bucketName, objectName);

    return {
      bucketName,
      objectName,
      deleted: true,
    };
  }

  static async deleteObjects(bucketName, objectNames) {
    await minioClient.removeObjects(bucketName, objectNames);

    return {
      bucketName,
      objectNames,
      deletedCount: objectNames.length,
    };
  }
}

module.exports = MediaModel;
