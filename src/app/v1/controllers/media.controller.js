const MediaService = require("../services/media.service");

class MediaController {
  async uploadSingleFile(req, res) {
    try {
      const file = await MediaService.uploadSingleFile(req);

      return res.status(200).json({
        success: true,
        message: "File uploaded successfully",
        data: file,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async uploadMultipleFiles(req, res) {
    try {
      const files = await MediaService.uploadMultipleFiles(req);

      return res.status(200).json({
        success: true,
        message: "Files uploaded successfully",
        data: files,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async downloadFile(req, res) {
    try {
      const { bucketName, objectName } = req.params;
      const dataStream = await MediaService.downloadFile(
        bucketName,
        objectName,
      );

      res.setHeader("Content-Type", "application/octet-stream");
      dataStream.pipe(res);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getObjectUrl(req, res) {
    try {
      const { bucketName, objectName } = req.params;
      const url = await MediaService.getObjectUrl(bucketName, objectName);

      return res.status(200).json({
        success: true,
        message: "Presigned URL generated successfully",
        data: url,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getObjectInfo(req, res) {
    try {
      const { bucketName, objectName } = req.params;
      const info = await MediaService.getObjectInfo(bucketName, objectName);

      return res.status(200).json({
        success: true,
        message: "Object info retrieved successfully",
        data: info,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteObject(req, res) {
    try {
      const { bucketName, objectName } = req.params;
      const result = await MediaService.deleteObject(bucketName, objectName);

      return res.status(200).json({
        success: true,
        message: "Object deleted successfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteObjects(req, res) {
    try {
      const { bucketName, objectNames } = req.body;
      const result = await MediaService.deleteObjects(bucketName, objectNames);

      return res.status(200).json({
        success: true,
        message: "Objects deleted successfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new MediaController();
