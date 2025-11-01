import crypto from "crypto";
import path from "path";
import fs from "fs";
import { directory } from "../index.js";
import moment from "moment";
import { cryptFileKey } from "../config/keys.js";
const key = Buffer.from(cryptFileKey, "hex");
export const cryptFile = (file) => {
  try {
    let iv = crypto.randomBytes(12);
    let cipher = crypto.createCipheriv("aes-256-ocb", key, iv, {
      authTagLength: 16,
    });

    let encrypt = cipher.update(file.buffer);

    let encrypt_file = Buffer.concat([encrypt, cipher.final()]);
    let authToken = cipher.getAuthTag();
    let file_iv_auth = Buffer.concat([iv, authToken, encrypt_file]);
    let storage_path = path.join(directory, "storage");
    if (!fs.existsSync(storage_path)) {
      fs.mkdirSync(storage_path);
    }
    let fileParts = file.originalname.split(".");
    fileParts.pop();
    let original_file_name = fileParts.join("");
    let file_name = Date.now() + "_" + original_file_name + ".enc";
    let result = fs.writeFileSync(
      path.join(storage_path, file_name),
      file_iv_auth
    );
    return `${file_name}`;
  } catch (err) {
    console.log("Erreur cryptage", err);
  }
};

export const decryptFile = (file_path) => {
  return new Promise((resolve, reject) => {
    try {
      let buffer = fs.readFileSync(file_path);
      let iv = buffer.slice(0, 12);
      let authToken = buffer.slice(12, 28);
      let encrypt_file = buffer.slice(28);
      let decipher = crypto.createDecipheriv("aes-256-ocb", key, iv, {
        authTagLength: 16,
      });
      decipher.setAuthTag(authToken);
      let decrypt_file = decipher.update(encrypt_file);
      let decrypted = Buffer.concat([decrypt_file, decipher.final()]);
      resolve(decrypted);
    } catch (err) {
      reject(err);
    }
  });
};
