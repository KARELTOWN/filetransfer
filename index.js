import express from "express";
const app = express();
import { configDotenv } from "dotenv";
import path from 'path'
import route from "./routes/route.js";
import { fileURLToPath } from "url";
export let directory = path.dirname(fileURLToPath(import.meta.url))

configDotenv();
// import syncDB from "./config/syncDB.js";
// syncDB();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use("/api/", route);
app.listen(process.env.PORT, process.env.HOST, () => {
  console.log("Serveur start on " + process.env.PORT);
});
