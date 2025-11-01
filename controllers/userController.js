import User from "../models/User.js";
import { matchedData } from "express-validator";
import userService from "../services/userService.js";
import { sendMail } from "../config/mail.js";
import VerifiedCode from "../models/VerifiedCode.js";
import { encrypt } from "../helpers/encrypt.js";
import bcrypt from "bcrypt";
import moment from "moment";
const { createOTPCode } = userService();
import jwt from "jsonwebtoken";
import ResetPassword from "../models/ResetPassword.js";
import { ExtractJwt } from "passport-jwt";
import { redisClient } from "../config/redis.js";
export default function userController() {
  const register = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let hashPassword = await bcrypt.hash(data.password, 10);
      let user = await User.create({ ...data, password: hashPassword });

      let OTPCode = createOTPCode();
      let code = await VerifiedCode.create({
        code: OTPCode,
        type: "register",
        userId: user.id,
      });
      let encrypt_email = encrypt(user.email);
      console.log("encrypt_email", encrypt_email);
      let link =
        process.env.FRONT_URL + "/confirm-register?tk=" + encrypt_email;
      
      let content = `<p> Votre code de vérification : <strong>${OTPCode}</strong>. Expiration dans 3 heures </p> <br> Lien de vérification : <a href='${link}'> ${link} <a>`;
      await sendMail({
        email: user.email,
        subject: "Code de vérification de compte",
        content,
      });

      const createUser = user.toJSON();
      delete createUser.password;
      delete createUser.id;
      return res
        .status(200)
        .json({ message: "Utilisateur créé", userData: createUser, link: link });
    } catch (err) {
      next(err);
    }
  };

  const confirmRegister = async (req, res, next) => {
    try {
      let verified_code = req.verified_code;
      if (verified_code?.userId) {
        await VerifiedCode.update(
          { used_at: moment().toDate() },
          { where: { id: verified_code.id } }
        );
        await User.update(
          { email_verified_at: moment().toDate(), is_active: true },
          { where: { id: verified_code?.userId } }
        );
        return res.status(200).json({ message: "Compte vérifié" });
      } else {
        return res.status(500).json({ message: "Vérification impossible" });
      }
    } catch (error) {
      next(error);
    }
  };

  const login = async (req, res, next) => {
    try {
      let token = jwt.sign(
        {
          id: req.user.id,
          email: req.user.email,
        },
        process.env.authKey,
        {
          expiresIn: "6h",
          issuer: 'http://localhost:3000'
        }
      );
      return res.status(200).json({ message: "Logged in", data: { token } });
    } catch (err) {
      next(err);
    }
  };

  const generateResetLink = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let encrypt_email = encrypt(data.email);
      let link = process.env.FRONT_URL + "/reset-password?tk=" + encrypt_email;
      let content = `<p>Lien de Réinitialisation : ${link} </p>`;
      await ResetPassword.create({ userId: req.user.id, token: encrypt_email });
      sendMail({
        email: data.email,
        subject: "Réinitialisation de mot de passe",
        content: content,
      });
      return res.status(200).json({ message: "Lien envoyé" });
    } catch (err) {
      next(err);
    }
  };

  const resetPassword = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let reset_password = req.reset_password;
      await ResetPassword.update(
        { used_at: moment().toDate() },
        { where: { id: reset_password.id } }
      );
      let hackPassword = await bcrypt.hash(data.password, 10);
      await User.update(
        {
          password: hackPassword,
        },
        {
          where: { id: reset_password.userId },
        }
      );
      return res.status(200).json({ message: "Mot de passe modifié" });
    } catch (err) {
      next(err);
    }
  };

  const deconnect = (req, res, next) => {
    try {
      let token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);
      jwt.verify(token, process.env.authKey, async (err, decoded) => {
        if (err) {
          return res.status(403).json({ message: "Token invalide" });
        }
        console.log('decoded', decoded)
        let expiration = decoded.exp - Math.floor(Date.now() / 1000);
        await redisClient.set(token, "blacklist", {
          EX: expiration,
          NX: true,
        });
        return res.status(200).json({ message: "Déconnexion effecutée" });
      });
    } catch (err) {
      next(err);
    }
  };

  return {
    register,
    confirmRegister,
    login,
    generateResetLink,
    resetPassword,
    deconnect,
  };
}
