import db from "../config/db.js";
import { DataTypes } from "sequelize";
import User from "./User.js";
import moment from "moment";
const VerifiedCode = db.define("VerifiedCode", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  code: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM(["login", "register"]),
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  used_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  expired_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: () => moment().add("3", "hours"),
  },
});


export default VerifiedCode;
