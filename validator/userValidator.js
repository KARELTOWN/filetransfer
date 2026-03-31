import { body } from "express-validator";
import validateError from "./validateError.js";
import { decrypt } from "../helpers/encrypt.js";
import userRepository from "../repository/userRepository.js";
import verifiedCodeRepository from "../repository/verifedCodeRepository.js";
import userService from "../services/userService.js";
import resetPasswordRepository from "../repository/resetPasswordRepository.js";
import dateService from "../services/dateService.js";
export const validateRegister = [
  body("firstname")
    .notEmpty()
    .withMessage("Prénom obligatoire")
    .isLength({ min: 2 })
    .withMessage("Prénom doit avoir au moins 2 caractères")
    .trim()
    .escape(),
  body("lastname")
    .notEmpty()
    .withMessage("Nom obligatoire")
    .isLength({ min: 2 })
    .withMessage("Nom doit avoir au moins 2 caractères")
    .trim()
    .escape(),
  body("email")
    .notEmpty()
    .withMessage("Email obligatoire")
    .isEmail()
    .withMessage("Un email est attendu")
    .normalizeEmail()
    .custom(async (value) => {
      let user = await userRepository().findByEmail(value);
      if (user) {
        throw new Error("Le compte existe déjà");
      }
      return true;
    }),
  body("password")
    .notEmpty()
    .withMessage("mot de passe obligatoire")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      minUppercase: 1,
    })
    .withMessage("Mot de passe fort attendu"),
  body("confirm_password")
    .notEmpty()
    .withMessage("Confirmation de mot de passe obligatoire")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Mot de passe non conformes");
      }
      return true;
    }),
  validateError,
];

export const validateConfirmRegister = [
  body("token").notEmpty().withMessage("Information invalide"),
  body("optcode")
    .notEmpty()
    .withMessage("Code non envoyé")
    .isLength({ min: 5, max: 5 })
    .withMessage("Le code doit avoir 5 chiffres")
    .isNumeric()
    .custom(async (value, { req }) => {
      console.log("token", req.body.token);
      let email = decrypt(req.body.token);
      let user_find = await userRepository().findByEmail(email);
      if (!user_find) {
        throw new Error("Utilisateur non trouvé");
      }
      console.log("email", email);
      console.log("user_find", user_find.id);

      let line_find = await verifiedCodeRepository().findOne(
        value,
        user_find.id,
      );
      console.log("line_findemail", line_find);

      if (line_find) {
        let rs = dateService().compareNowIsSameOrBeforeDate(
          line_find.expired_at,
        );
        if (rs) {
          req.verified_code = line_find;
          return true;
        } else {
          throw new Error("Lien expiré");
        }
      }
      throw new Error("Code invalide");
    }),
  validateError,
];

export const validateLogin = [
  body("email")
    .notEmpty()
    .withMessage("Email obligatoire")
    .isEmail()
    .withMessage("Un email est attendu")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("mot de passe obligatoire")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      minUppercase: 1,
    })
    .withMessage("Mot de passe fort attendu")
    .custom(async (value, { req }) => {
      let user = await userRepository().findByEmail(req.body.email, true);
      if (!user) {
        throw new Error("Email ou mot de passe incorrecte");
      }
      if (user.is_active === false) {
        throw new Error("Ce compte est inactif");
      }
      let password_correct = await userService().comparePassword(
        value,
        user.password,
      );
      if (password_correct === true) {
        req.user = user;
        return true;
      }
      throw new Error("Email ou mot de passe incorrecte");
    }),
  validateError,
];

export const validateEmailInBody = [
  body("email")
    .notEmpty()
    .withMessage("Email obligatoire")
    .isEmail()
    .withMessage("Un email est attendu")
    .normalizeEmail()
    .custom(async (value, { req }) => {
      let user = await userRepository().findByEmail(value);
      if (!user) {
        throw new Error("Compte non trouvé");
      }
      req.user = user;
      return true;
    }),
  validateError,
];

export const validateResetPassword = [
  body("token")
    .notEmpty()
    .withMessage("Information invalide")
    .custom(async (value, { req }) => {
      let email = decrypt(value);
      let user = await userRepository().findByEmail(email);
      if (!user) {
        throw new Error("Lien invalide");
      }
      let reset_link = await resetPasswordRepository().findOne({
        userId: user.id,
        token: value,
        used_at: null,
      });
      if (!reset_link) {
        throw new Error("Lien invalide");
      }

      let rs = dateService().compareNowIsSameOrBeforeDate(
        reset_link.expired_at,
      );

      if (rs) {
        req.reset_password = reset_link;
        return true;
      } else {
        throw new Error("Lien expiré");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("mot de passe obligatoire")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      minUppercase: 1,
    })
    .withMessage("Mot de passe fort attendu")
    .custom(async (value, { req }) => {
      let email = decrypt(req.body.token);
      let user = await userRepository().findByEmail(email, true);
      if (!user) {
        throw new Error("Lien invalide");
      }
      let issame = await userService().comparePassword(value, user.password);
      if (issame === true) {
        throw new Error("Ce mot de passe correspond à l'ancien");
      }
      return true;
    }),
  body("confirm_password")
    .notEmpty()
    .withMessage("Confirmation de mot de passe obligatoire")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Mot de passe non conformes");
      }
      return true;
    }),
  validateError,
];
