import moment from "moment";
import userService from "./userService.js";
import userRepository from "../repository/userRepository.js";
import transferRepository from "../repository/transferRepository.js";
import { cryptFile, decryptFile } from "../helpers/cryptFile.js";
import fileRepository from "../repository/fileRepository.js";
import { configDotenv } from "dotenv";
import { sendMail } from "../config/mail.js";
import db from "../models/index.js";
import jwt from "jsonwebtoken";
import fileService from "./fileService.js";
configDotenv();

export default function transferService() {
  async function create(data, files, userId, userEmail) {
    const t = await db.sequelize.transaction();
    let dataCommit = false;
    try {
      let expired_at = moment().add(data.timeout, "minutes").toDate();
      let have_password = data.password ? true : false;
      let crypt_password =
        have_password === true
          ? await userService().hashPassword(data.password)
          : null;

      const transfers_data = await Promise.all(
        data.receivers.map(async (receiver) => {
          const user = await userRepository().findByEmail(receiver);
          return {
            sender: userId,
            receiver: user ? user.id : receiver,
            password: crypt_password || "",
            expired_at,
            required_password: have_password,
          };
        }),
      );
      const transfers =
        await transferRepository().createTransfers(transfers_data);
      const transfer_ids = transfers.map((transfer, index) => ({
        receiver: data.receivers[index],
        tid: transfer.id,
        have_password,
      }));

      for (const fl of files) {
        let file = cryptFile(fl);
        await fileService().uploadFile(file);
        const file_data = transfer_ids.map((transfer_id) => ({
          key: file.filename,
          original_name: fl.originalname,
          mimetype: fl.mimetype,
          transfer_id: transfer_id.tid,
        }));

        await fileRepository().createFiles(file_data);
      }
      await t.commit();
      dataCommit = true;
      let password_protect = data.password ? "protégé par mot de passe" : "";
      for (const transfer_id of transfer_ids) {
        let url =
          process.env.FRONT_URL + "/transfer?tid=" + transfer_id.tid;
        let content = `<p> Vous avez reçu un transfert de fichier ${password_protect}. Cliquez sur ce lien pour le télécharger : <strong>${url}</strong>.`;

        await sendMail({
          email: transfer_id.receiver,
          subject: `Fichier envoyé par ${userEmail}`,
          content,
        });
      }

      return true;
    } catch (err) {
      if (dataCommit === false) {
        await t.rollback();
      }
      throw err;
    }
  }

  const downloadToken = (transfer_id) => {
    let token = jwt.sign(
      {
        id: transfer_id,
      },
      process.env.authKey,
      {
        expiresIn: process.env.DOWLOAD_TOKEN_LIFETIME ?? "5m",
      },
    );
    return token;
  };

  const getFiles = async (transfer_id) => {
    let files = await fileRepository().findAll({
      where: {
        transfer_id: transfer_id,
      },
    });
    console.log("tranqfer_fil", files);

    return files;
  };

  const downloadFile = async (file_id) => {
    let file = await fileRepository().findById(file_id);
    let file_buffer = await fileService().getFile(file.key);
    let file_content = await decryptFile(file_buffer);
    return { file, file_content };
  };
  return {
    create,
    downloadToken,
    getFiles,
    downloadFile,
  };
}
