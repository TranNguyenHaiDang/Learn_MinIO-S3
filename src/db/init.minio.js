const { Client } = require("minio");

const minioClient = new Client({
  endPoint: process.env.ENDPOINT,
  port: process.env.MINIO_PORT,
  useSSL: false,
  accessKey: process.env.ACCESS_KEY,
  secretKey: process.env.SECRET_KEY,
});

module.exports = minioClient;
