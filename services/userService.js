import bcrypt from "bcrypt";
import userRepository from "../repository/userRepository.js";
import verifiedCodeRepository from "../repository/verifedCodeRepository.js";
import resetPasswordRepository from "../repository/resetPasswordRepository.js";
import { configDotenv } from "dotenv";
configDotenv();
import { encrypt } from "../helpers/encrypt.js";
import { sendMail } from "../config/mail.js";
import { redisClient } from "../config/redis.js";
import moment from "moment";
import jwt from "jsonwebtoken";

export default function userService() {
  const createOTPCode = (length = 5) => {
    let otp = "";
    for (let i = 0; i < length; i++) {
      otp += Math.floor(Math.random() * 10); // chiffre entre 0 et 9
    }
    return otp;
  };
  const comparePassword = async (value, cryptPass) => {
    return await bcrypt.compare(value, cryptPass);
  };

  const createUser = async (data) => {
    let user = await userRepository().create(data);
    let OTPCode = createOTPCode();
    await verifiedCodeRepository().create({
      code: OTPCode,
      type: "register",
      userId: user.id,
    });
    let encrypt_email = encrypt(user.email);

    let link = process.env.FRONT_URL + "/confirm-register?tk=" + encrypt_email;

    let content = `<p> Votre code de vérification : <strong>${OTPCode}</strong>. Expiration dans 3 heures </p> <br> Lien de vérification : <a href='${link}'> ${link} <a>`;
    await sendMail({
      email: user.email,
      subject: "Code de vérification de compte",
      content,
    });

    const newUser = user.toJSON();
    delete newUser.password;
    delete newUser.id;
    return newUser;
  };

  const confirmRegister = async (verified_code) => {
    if (verified_code?.userId) {
      await verifiedCodeRepository().update(
        { used_at: moment().toDate() },
        { where: { id: verified_code.id } },
      );

      await userRepository().update(
        { email_verified_at: moment().toDate(), is_active: true },
        { where: { id: verified_code?.userId } },
      );
      return true;
    } else {
      return false;
    }
  };

  const createAccessToken = (userId, userEmail) => {
    let token = jwt.sign(
      {
        id: userId,
        email: userEmail,
      },
      process.env.authKey,
      {
        expiresIn: process.env.ACCESS_TOKEN_LIFETIME.toString() ?? "6h",
        issuer: process.env.ISSUER.toString() ?? "http://localhost:3000",
      },
    );
    return token;
  };

  const resetLink = async (email) => {
    let encrypt_email = encrypt(email);
    let link = process.env.FRONT_URL + "/reset-password?tk=" + encrypt_email;
    let content = `<p>Lien de Réinitialisation : ${link} </p>`;
    await resetPasswordRepository().create({
      userId: req.user.id,
      token: encrypt_email,
    });
    await sendMail({
      email,
      subject: "Réinitialisation de mot de passe",
      content: content,
    });
  };

  const hashPassword = async (password) => {
    const saltRounds = parseInt(process.env.SALT_ROUND, 10) || 10;
    return await bcrypt.hash(password, saltRounds);
  };

  const resetPassword = async (resetPasswordId, userId, password) => {
    await resetPasswordRepository().update(
      { used_at: moment().toDate() },
      { where: { id: resetPasswordId } },
    );
    let hackPassword = await hashPassword(password);
    await userRepository().update(
      {
        password: hackPassword,
      },
      {
        where: { id: userId },
      },
    );
  };

  const clearAuth = async (token) => {
    jwt.verify(token, process.env.authKey, async (err, decoded) => {
      if (err) {
        return 403;
      }
      let expiration = decoded.exp - Math.floor(Date.now() / 1000);
      await redisClient.set(token, "blacklist", {
        EX: expiration,
        NX: true,
      });
      return 200;
    });
  };
  return {
    createOTPCode,
    comparePassword,
    createUser,
    confirmRegister,
    createAccessToken,
    resetLink,
    resetPassword,
    clearAuth,
    hashPassword,
  };
}
