import express from "express";
import {
  validateRegister,
  validateConfirmRegister,
  validateLogin,
  validateEmailInBody,
  validateResetPassword
} from "../validator/userValidator.js";
const userRoute = express.Router();
import userController from "../controllers/userController.js";
import { isAuthentificate } from "../middleware/authentificate.js";
const { register, confirmRegister, login, generateResetLink, resetPassword, deconnect } = userController();

userRoute.post("/register", validateRegister, register);
userRoute.post("/confirm_register", validateConfirmRegister, confirmRegister);
userRoute.post("/login", validateLogin, login);
userRoute.get("/users", isAuthentificate, (req, res) => {
  res.status(200).json({ message: "GET", data: req.user });
});

userRoute.post("/forgot_password", validateEmailInBody, generateResetLink);
userRoute.post("/reset_password", validateResetPassword, resetPassword);
userRoute.get("/deconnect", isAuthentificate, deconnect);

export default userRoute;
