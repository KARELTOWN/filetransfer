import { body } from "express-validator";
import validateError from "./validateError.js";
import User from "../models/User.js";
import { decrypt } from "../helpers/encrypt.js";
import VerifiedCode from "../models/VerifiedCode.js";
import bcrypt from "bcrypt";
import moment from "moment";
import ResetPassword from "../models/ResetPassword.js";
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
      let user = await User.findOne({ where: { email: value } });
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
      let email = decrypt(req.body.token);
      console.log("email", email);
      let user_find = await User.findOne({ where: { email: email } });
      if (!user_find) {
        throw new Error("Utilisateur non trouvé");
      }
      let line_find = await VerifiedCode.findOne({
        where: {
          code: value,
          userId: user_find.id,
          used_at: null,
          type: "register",
        },
      });
      if (line_find) {
        let now = moment();
        let expired_at = moment(line_find.expired_at);
        if (now.isSameOrBefore(expired_at)) {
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
      let user = await User.unscoped().findOne({ where: { email: req.body.email } });
      if (!user) {
        throw new Error("Email ou mot de passe incorrecte");
      }
      let password_correct = await bcrypt.compare(value, user.password);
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
    .custom(async (value, {req}) => {
      let user = await User.findOne({ where: { email: value } });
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
    .custom(async (value, {req}) => {
      let email = decrypt(value);
      console.log('emailoiii', email)
      let user = await User.findOne({ where: { email: email } });
      if (!user) {
        throw new Error("Lien invalide");
      }
      let reset_link = await ResetPassword.findOne({
        userId: user.id,
        token: value,
        used_at: null,
      });
      if (!reset_link) {
        throw new Error("Lien invalide");
      }

      let now = moment();
      let expired_at = moment(reset_link.expired_at);
      console.log("now", now)
            console.log("expired_at", expired_at)

      if (now.isSameOrBefore(expired_at)) {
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
    .custom(async (value, {req}) => {
      let email = decrypt(req.body.token);
      let user = await User.unscoped().findOne({ where: { email: email } });
      if (!user) {
        throw new Error("Lien invalide");
      }
      let issame = await bcrypt.compare(value, user.password);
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
