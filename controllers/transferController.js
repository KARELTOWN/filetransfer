import { matchedData } from "express-validator";
import transferService from "../services/transferService.js";

export default function transferController() {
  const createTransfer = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let files = req.files || [];
      console.log("files", req.body);
      if (
        !Array.isArray(files) ||
        (Array.isArray(files) && files.length == 0)
      ) {
        return res.status(500).json({ message: "Un fichier est attendu" });
      }
      for (const file of files) {
        let size = (file.size / 1024).toFixed(2);
        let maxFileSize = 10 * 1024 * 1024;
        if (size > maxFileSize) {
          return res
            .status(500)
            .json({ message: `Le fichier ${file.originalname} dépasse 10 Go` });
        }
      }

      await transferService().create(data, files, req.user.id, req.user.email);

      return res.status(200).json({ message: "Exécuter" });
    } catch (err) {
      next(err);
    }
  };

  const createDownloadToken = async (req, res, next) => {
    try {
      const data = matchedData(req);
      let token = transferService().downloadToken(data.transfer_id);
      if (token) {
        return res.status(200).json({ message: "Connexion réussie", token });
      } else {
        return res.status(403).json({ message: "Connexion refusée" });
      }
    } catch (err) {
      next(err);
    }
  };

  const getTransferFiles = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let files = await transferService().getFiles(data.transfer_id);
      return res
        .status(200)
        .json({ message: "Fichiers récupérés", data: files });
    } catch (err) {
      next(err);
    }
  };

  const downloadTransferFile = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let response = await transferService().downloadFile(data.file_id);
      res.setHeader(
        "Content-Type",
        response.file.mimetype || "application/octet-stream",
      );
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${response.file.original_name}"`,
      );
      res.setHeader("Content-Type", response.file.mimetype); 

      return res.status(200).send(response.file.content);
    } catch (err) {
      next(err);
    }
  };
  return {
    createTransfer,
    downloadTransferFile,
    createDownloadToken,
    getTransferFiles,
  };
}
