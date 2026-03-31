import express from "express";
import path from "path";
import { configDotenv } from "dotenv";
import { fileURLToPath } from "url";
import cors from "cors";
configDotenv();

import route from "./routes/route.js";
export let directory = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const corsOption = {
  origin: ["http://localhost:5173"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};
app.use(cors(corsOption));

app.use("/api/", route);
app.listen(process.env.PORT, process.env.HOST, () => {
  console.log("Serveur start on " + process.env.PORT);
});
