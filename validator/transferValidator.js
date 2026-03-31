import { body } from "express-validator";
import validateError from "./validateError.js";
import moment from "moment";
import authService from "../services/authService.js";
import transferRepository from "../repository/transferRepository.js";
import dateService from "../services/dateService.js";
import userService from "../services/userService.js";
import fileRepository from "../repository/fileRepository.js";
import validator from "validator";
import userRepository from "../repository/userRepository.js";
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
      let timeout_date = moment().add(value, "minutes");
      if (!timeout_date.isValid()) {
        throw new Error("Une durée en minute est attendue");
      }
      return true;
    }),
  body("password")
    .optional({ checkFalsy: true })
    .isStrongPassword()
    .withMessage("Un mot de passe fort est attendu"),
  validateError,
];

export const validatorCreateDownloadToken = [
  body("email")
    .optional({checkFalsy: true})
    .isEmail()
    .withMessage("Un email est attendu")
    .normalizeEmail(),

  body("password")
    .optional({ checkFalsy: true })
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
      let transfer_exist = await transferRepository().findById(value);
      if (!transfer_exist) {
        throw new Error("Transfer non trouvé");
      }
      let isAfter = dateService().compareNowIsAfterDate(
        transfer_exist.expired_at,
      );
      if (isAfter) {
        throw new Error("Le transfert a expiré");
      } else {
        const user = authService().getUserFromRequest(req) || null;
        const receiver = user ? user.email : req.body.email;
        if (validator.isUUID(transfer_exist.receiver, "all")) {
          let transfer_receiver = await userRepository().findById(
            transfer_exist.receiver,
          );
          if (transfer_receiver?.email !== receiver) {
            throw new Error("Accès non autorisé");
          }
        } else if (validator.isEmail(transfer_exist.receiver)) {
          if (transfer_exist.receiver !== receiver) {
            throw new Error("Accès non autorisé");
          }
        }
        console.log('password', transfer_exist.password)
                console.log('password', password)

        if (transfer_exist.password && password !== undefined) {
          let same_password = await userService().comparePassword(
            password,
            transfer_exist.password,
          );
          if (!same_password) {
            throw new Error("Mot de passe erroné");
          }
        } else if (transfer_exist.password && password == undefined) {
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
      let transfer_exist = await transferRepository().findById(value);
      if (!transfer_exist) {
        throw new Error("Transfer non trouvé");
      }
      let isAfter = dateService().compareNowIsAfterDate(
        transfer_exist.expired_at,
      );

      if (isAfter) {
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
    .custom(async (value, { req }) => {
      let file_found = await fileRepository().findById(value);
      if (!file_found) {
        throw new Error("Fichier non trouvé");
      }
      req.body.file_found = file_found;
      return true;
    }),
  validateError,
];
