import cryptojs from "crypto-js";
import { cryptSimpleDataSecretKey } from "../config/keys.js";
export const encrypt = (data) => {
  return cryptojs.AES.encrypt(data, cryptSimpleDataSecretKey).toString();
};

export const decrypt = (data) => {
  let datadecrypt = cryptojs.AES.decrypt(data, cryptSimpleDataSecretKey);
  return datadecrypt.toString(cryptojs.enc.Utf8);
};
