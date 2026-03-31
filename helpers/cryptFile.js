import crypto from "crypto";
import { v7 } from "uuid";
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

    let fileParts = file.originalname.split(".");
    fileParts.pop();
    let original_file_name = fileParts.join("");
    let file_name = Date.now() + "_" + v7() + "_" + original_file_name + ".enc";
    return {
      buffer: file_iv_auth,
      filename: file_name,
    };
  } catch (err) {
    console.log("Erreur cryptage", err);
  }
};

export const decryptFile = (buffer) => {
  return new Promise((resolve, reject) => {
    try {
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
