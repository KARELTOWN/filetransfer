import db from "../config/db.js";
import { DataTypes } from "sequelize";
import User from "./User.js";
import moment from 'moment'
const ResetPassword = db.define("ResetPassword", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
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

export default ResetPassword;
