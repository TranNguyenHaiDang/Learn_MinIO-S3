const dayjs = require("dayjs");
const path = require("path");
const { nanoid } = require("nanoid");

const generateObjectId = ({
  company = "minio",
  type = "file",
  randomLength = 8,
  originalName = "",
} = {}) => {
  const date = dayjs().format("YYYYMMDD");
  const randomId = nanoid(randomLength);
  const ext = path.extname(originalName || "");
  console.log(ext);
  return `${company}-${type}-${date}-${randomId}${ext}`;
};

const getFileTypeFromMime = (mimeType = "") => {
  if (!mimeType || typeof mimeType !== "string") return "unknown";

  const lowerMime = mimeType.toLowerCase();

  if (lowerMime.startsWith("image/")) return "image";
  if (lowerMime.startsWith("video/")) return "video";
  if (lowerMime.startsWith("audio/")) return "audio";
  if (lowerMime === "application/pdf") return "pdf";
  if (lowerMime.startsWith("text/")) return "text";

  if (
    lowerMime.includes("zip") ||
    lowerMime.includes("rar") ||
    lowerMime.includes("tar") ||
    lowerMime.includes("gzip") ||
    lowerMime.includes("7z")
  ) {
    return "archive";
  }

  if (lowerMime.includes("msword") || lowerMime.includes("wordprocessingml")) {
    return "word";
  }

  if (lowerMime.includes("ms-excel") || lowerMime.includes("spreadsheetml")) {
    return "excel";
  }

  if (
    lowerMime.includes("ms-powerpoint") ||
    lowerMime.includes("presentationml")
  ) {
    return "powerpoint";
  }

  return "document";
};
const getFolderByFileType = (fileType = "unknown") => {
  const map = {
    image: "images",
    video: "videos",
    audio: "audios",
    pdf: "pdfs",
    text: "texts",
    archive: "archives", // Sửa 'zip' thành 'archive'
    word: "docs", // Sửa 'doc' thành 'word'
    excel: "excels",
    powerpoint: "powerpoints", // Bổ sung thêm
    document: "documents", // Bổ sung thêm
    unknown: "others",
  };
  return map[fileType] || "others";
};
module.exports = {
  generateObjectId,
  getFileTypeFromMime,
  getFolderByFileType,
};
