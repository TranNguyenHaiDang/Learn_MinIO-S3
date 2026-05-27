const express = require("express");
const MediaController = require("../../controllers/media.controller");
const MulterUpload = require("../../../../utils/multer.util");

const router = express.Router();

router.post("/upload/single", MulterUpload.single("file"), (req, res) =>
  MediaController.uploadSingleFile(req, res),
);

router.post("/upload/multiple", MulterUpload.array("files"), (req, res) =>
  MediaController.uploadMultipleFiles(req, res),
);

router.get("/:bucketName/:objectName/url", (req, res) =>
  MediaController.getObjectUrl(req, res),
);

router.get("/:bucketName/:objectName/info", (req, res) =>
  MediaController.getObjectInfo(req, res),
);

router.get("/:bucketName/:objectName", (req, res) =>
  MediaController.downloadFile(req, res),
);

router.delete("/multiple", (req, res) =>
  MediaController.deleteObjects(req, res),
);

router.delete("/:bucketName/:objectName", (req, res) =>
  MediaController.deleteObject(req, res),
);

module.exports = router;
