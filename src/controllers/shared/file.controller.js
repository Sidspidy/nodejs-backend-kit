import {
  uploadFile,
  uploadMultipleFiles,
} from "../../services/upload.service.js";
import { Response } from "../../utils/response.js";

export const FileController = {
  single: async (req, res) => {
    try {
      const file = await uploadFile({
        fileBuffer: req.file.buffer,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
      });
      return Response.success(res, "File uploaded", file);
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  multiple: async (req, res) => {
    try {
      const files = await uploadMultipleFiles(req.files); // `req.files` from multer
      return Response.success(res, "Files uploaded", files);
    } catch (err) {
      return Response.serverError(res, err);
    }
  },

  upload: async (req, res) => {
    return FileController.single(req, res);
  },

  getFile: async (req, res) => {
    // Stub for getFile
    const { filename } = req.params;
    return Response.success(res, "File fetched", { filename });
  },
};
