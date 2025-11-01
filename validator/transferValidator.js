import { body, param, validationResult } from "express-validator";
import validateError from "./validateError.js";
import moment from "moment";
import bcrypt from "bcrypt";
import Transfer from "../models/Transfer.js";
import File from "../models/File.js";
import fs from "fs";
import path from "path";
import { directory } from "../index.js";
export const validateCreateTransfer = [
  body("receivers")
    .isArray({ min: 1 })
    .withMessage("Veuillez ajouter au moins un destinataire"),
  body("receivers.*")
    .isEmail()
    .withMessage("Une adresse email est attendue")
    .normalizeEmail()
    .trim(),
  body("title").notEmpty().withMessage("Titre obligatoire").trim(),
  body("description").optional().isString(),
  body("timeout")
    .notEmpty()
    .withMessage("La durée est obligatoire")
    .custom((value) => {
      let timeout_date = moment().add(value, "seconds");
      if (!timeout_date.isValid()) {
        throw new Error("Une durée en seconde est attendu");
      }
      return true;
    }),
  body("password")
    .optional()
    .isStrongPassword()
    .withMessage("Un mot de passe fort est attendu"),
  validateError,
];

export const validatorCreateDownloadToken = [
  body("email")
    .notEmpty()
    .withMessage("Email obligatoire")
    .isEmail()
    .withMessage("Un email est attendu")
    .normalizeEmail(),

  body("password")
    .optional()
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      minUppercase: 1,
    })
    .withMessage("Mot de passe fort attendu"),
  body("transfer_id")
    .notEmpty()
    .withMessage("L'id du transfert est obligatoire")
    .custom(async (value, { req }) => {
      let { password } = req.body;
      console.log('password', password)
      let transfer_exist = await Transfer.findOne({
        where: {
          uniqueTransferId: value,
        },
      });
      console.log('store pass', transfer_exist.password)
      if (!transfer_exist) {
        throw new Error("Transfer non trouvé");
      }
      let now = moment.now();
      let timeout = moment(transfer_exist.expired_at);
      if (timeout.isBefore(now)) {
        throw new Error("Le transfert a expiré");
      } else {
        if (transfer_exist.receiver !== req.body.email) {
          throw new Error("Accès non autorisé");
        } else if (transfer_exist.password && password !== undefined) {
          console.log('fff')
          let same_password = await bcrypt.compare(
            password,
            transfer_exist.password
          );
          if (!same_password) {
            throw new Error("Mot de passe erroné");
          }
        } else if (transfer_exist.password && password == undefined) {
          console.log('ffd')
          throw new Error("Mot de passe requis");
        }
      }
      return true;
    }),
  validateError,
];

export const validatorGetTransferFiles = [
  body("transfer_id")
    .notEmpty()
    .withMessage("L'id du transfert est obligatoire")
    .custom(async (value, { req }) => {
      let transfer_exist = await Transfer.findOne({
        where: {
          uniqueTransferId: value,
        },
      });
      if (!transfer_exist) {
        throw new Error("Transfer non trouvé");
      }
      let now = moment.now();
      let timeout = moment(transfer_exist.expired_at);
      if (timeout.isBefore(now)) {
        throw new Error("Le transfert a expiré");
      }
      return true;
    }),
  validateError,
];

export const validateDownloadTransferFile = [
  body("file_id")
    .notEmpty()
    .withMessage("Identifiant obligatoire")
    .custom(async (value, {req}) => {
      let file_found = await File.findByPk(value);
      if (!file_found) {
        throw new Error("Fichier non trouvé");
      } else if (!fs.existsSync(path.join(directory, file_found.path))) {
        throw new Error("Fichier non trouvé");
      }
      req.body.file_found = file_found;
      return true;
    }),
  validateError,
];
