import express from "express";
import multer from "multer";
import transferController from "../controllers/transferController.js";
import { validateCreateTransfer, validatorCreateDownloadToken, validatorGetTransferFiles, validateDownloadTransferFile } from "../validator/transferValidator.js";
import { isAuthentificate } from "../middleware/authentificate.js";
import downloadMiddleware from "../middleware/downloadMiddleware.js";
const { createTransfer, createDownloadToken, getTransferFiles, downloadTransferFile } = transferController();
const transferRoute = express.Router();
const storage = multer.memoryStorage();
const uploadFile = multer({ storage: storage });
transferRoute.post(
  "/upload",
  isAuthentificate,
  uploadFile.array("files"),
  validateCreateTransfer,
  createTransfer,
);

transferRoute.post(
  "/login",
  validatorCreateDownloadToken,
  createDownloadToken
);

transferRoute.post(
  "/get_files",
  downloadMiddleware,
  validatorGetTransferFiles,
  getTransferFiles
);

transferRoute.post(
  "/download_file",
  downloadMiddleware,
  validatorGetTransferFiles,
  validateDownloadTransferFile,
  downloadTransferFile
);

export default transferRoute;
