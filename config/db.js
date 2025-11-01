import { Sequelize } from "sequelize";
import {configDotenv} from 'dotenv'
configDotenv()
const db = new Sequelize(
  process.env.DBNAME,
  process.env.DBUSER,
  process.env.DBPASSWORD,
  {
    host: process.env.DBHOST,
    port: process.env.DBPORT,
    dialect: "mysql",
  }
);
export default db;
