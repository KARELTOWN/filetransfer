import { matchedData } from "express-validator";
import { cryptFile, decryptFile } from "../helpers/cryptFile.js";
import File from "../models/File.js";
import Transfer from "../models/Transfer.js";
import moment from "moment";
import { encrypt } from "../helpers/encrypt.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import { directory } from "../index.js";
import { sendMail } from "../config/mail.js";
export default function transferController() {
  const createTransfer = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let files = req.files || [];
      if (
        !Array.isArray(files) ||
        (Array.isArray(files) && files.length == 0)
      ) {
        return res.status(500).json({ message: "Un fichier est attendu" });
      }
      for (const file of files) {
        let size = (file.size / 1024).toFixed(2);
        let maxFileSize = 2 * 1024 * 1024;
        if (size > maxFileSize) {
          return res
            .status(500)
            .json({ message: `Le fichier ${file.originalname} dépasse 2 Go` });
        }
      }
      let transfer_ids = [];
      let expired_at = moment().add(data.timeout, "seconds").toDate();
      let have_password = data.password ? true : false;
      let crypt_password =
        have_password === true
          ? await bcrypt.hashSync(data.password, 10)
          : null;
      for (const receiver of data.receivers) {
        let new_transfer = await Transfer.create({
          sender: req.user.id,
          receiver,
          password: crypt_password || "",
          expired_at,
          required_password: have_password,
        });
        transfer_ids.push({
          receiver,
          tid: new_transfer.uniqueTransferId,
          have_password,
        });
      }
      for (const fl of files) {
        console.log('file buffer', fl)
        let file_name = cryptFile(fl);
        for (const transfer_id of transfer_ids) {
          await File.create({
            name: file_name,
            original_name: fl.originalname,
            path: `storage/${file_name}`,
            transfer_id: transfer_id.tid,
          });
        }
      }
      let password_protect = data.password ? "protégé par mot de passe" : "";
      for (const transfer_id of transfer_ids) {
        let pass = transfer_id.have_password === true ? "?pass=pass" : "";
        let url =
          process.env.FRONT_URL + "/transfer?tid=" + transfer_id.tid + pass;
        let content = `<p> Vous avez reçu un transfert de fichier ${password_protect}. Cliquez sur ce lien pour le télécharger : <strong>${url}</strong>.`;

        await sendMail({
          email: transfer_id.receiver,
          subject: `Fichier envoyé par ${req.user.email}`,
          content,
        });
      }

      return res.status(200).json({ message: "Exécuter" });
    } catch (err) {
      next(err);
    }
  };

  const createDownloadToken = async (req, res, next) => {
    try {
      let token = jwt.sign(
        {
          uniqueTransferId: req.body.transfer_id,
        },
        process.env.authKey,
        {
          expiresIn: "5m",
        }
      );
      res.setHeaders(new Map().set("download-token", token));
      return res.status(200).json({ message: "Connexion réussie" });
    } catch (err) {
      next(err);
    }
  };

  const getTransferFiles = async (req, res, next) => {
    try {
      let files = await File.findAll({
        where: {
          transfer_id: req.body.transfer_id,
        },
      });
      return res.status(200).json({ message: "Files", data: files });
    } catch (err) {
      next(err);
    }
  };

  const downloadTransferFile = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let file = await File.findByPk(data.file_id);
      let file_content = await decryptFile(file.path);
      res.setHeader("Content-Type", "image/*");
res.setHeader("Content-Disposition", `attachment; filename="${file.original_name}"`);
      return res.status(200).send(file_content);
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
