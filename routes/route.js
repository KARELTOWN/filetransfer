import express from "express";
const route = express.Router();
import userRoute from "./userRoute.js";
import { isAuthentificate } from "../middleware/authentificate.js";
import transferRoute from "./transferRoute.js";
route.use("/", userRoute);
route.use('/transfer/', transferRoute)
export default route