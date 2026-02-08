import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";
import mime from "mime-types";
import { getStorage } from "firebase-admin/storage";
import AWS from "aws-sdk";

// ---------- FIREBASE UPLOAD ----------
export const uploadToFirebase = async (fileBuffer, originalName, mimeType) => {
  const fileId = `${uuid()}-${originalName}`;
  const bucket = getStorage().bucket();
  const file = bucket.file(`uploads/${fileId}`);

  await file.save(fileBuffer, { contentType: mimeType });
  const [url] = await file.getSignedUrl({
    action: "read",
    expires: "03-09-2491",
  });
  return { url, fileId };
};

// ---------- AWS S3 UPLOAD ----------
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

export const uploadToS3 = async (fileBuffer, originalName, mimeType) => {
  const fileId = `${uuid()}-${originalName}`;
  const params = {
    Bucket: process.env.AWS_BUCKET, // use AWS_BUCKET from env.js pattern
    Key: `uploads/${fileId}`,
    Body: fileBuffer,
    ContentType: mimeType,
    ACL: "public-read",
  };

  const data = await s3.upload(params).promise();
  return { url: data.Location, fileId };
};

// ---------- LOCAL UPLOAD ----------
export const uploadToLocal = async (fileBuffer, originalName, mimeType) => {
  const fileId = `${uuid()}-${originalName}`;
  const ext = mime.extension(mimeType);
  const filePath = path.join("public/uploads", `${fileId}.${ext}`);
  fs.writeFileSync(filePath, fileBuffer);
  // Ensure we use process.env.BASE_URL or reconstruct it
  const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
  const url = `${baseUrl}/uploads/${fileId}.${ext}`;
  return { url, fileId };
};

// ---------- UNIVERSAL EXPORT ----------
export const uploadFile = async ({ fileBuffer, originalName, mimeType }) => {
  const target = process.env.UPLOAD_TARGET || "local"; // 'firebase' | 's3' | 'local'

  if (target === "firebase") {
    return await uploadToFirebase(fileBuffer, originalName, mimeType);
  } else if (target === "s3") {
    return await uploadToS3(fileBuffer, originalName, mimeType);
  } else {
    return await uploadToLocal(fileBuffer, originalName, mimeType);
  }
};

export const uploadMultipleFiles = async (files) => {
  const uploadPromises = files.map((file) =>
    uploadFile({
      fileBuffer: file.buffer,
      originalName: file.originalname,
      mimeType: file.mimetype,
    })
  );
  return await Promise.all(uploadPromises);
};
