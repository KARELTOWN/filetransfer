import { matchedData } from "express-validator";
import userService from "../services/userService.js";
import { ExtractJwt } from "passport-jwt";

export default function userController() {
  const register = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let newUser = await userService().createUser(data);
      return res.status(200).json({
        message: "Utilisateur créé",
        userData: newUser,
      });
    } catch (err) {
      console.error(err);
      next(err);
    }
  };

  const confirmRegister = async (req, res, next) => {
    try {
      let response = await userService().confirmRegister(req.verified_code);
      if (response) {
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
      let token = userService().createAccessToken(req.user.id, req.user.email);
      return res.status(200).json({ message: "Logged in", data: { token } });
    } catch (err) {
      next(err);
    }
  };

  const generateResetLink = async (req, res, next) => {
    try {
      let data = matchedData(req);
      await userService().resetLink(data.email);
      return res.status(200).json({ message: "Lien envoyé" });
    } catch (err) {
      next(err);
    }
  };

  const resetPassword = async (req, res, next) => {
    try {
      let data = matchedData(req);
      let reset_password = req.reset_password;
      await userService().resetPassword(
        reset_password.id,
        reset_password.userId,
        data.password,
      );
      return res.status(200).json({ message: "Mot de passe modifié" });
    } catch (err) {
      next(err);
    }
  };

  const deconnect = (req, res, next) => {
    try {
      let token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);
      if (token) {
        let code = userService().clearAuth(token);
        if (code === 403) {
          return res.status(403).json({ message: "Token invalide" });
        } else {
          return res.status(200).json({ message: "Déconnexion effecutée" });
        }
      } else {
        return res.status(403).json({ message: "Déconnexion impossible" });
      }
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
