import { DataTypes } from "sequelize";
import db from "../config/db.js";
import validator from "validator";
import User from "./User.js";

const Transfer = db.define("Transfer", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  sender: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  receiver: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      customPasswordValidator(value) {
        if (value) {
          if (
            !validator.isStrongPassword(value, {
              minLength: 8,
              minLowercase: 1,
              minUppercase: 1,
              minNumbers: 1,
              minSymbols: 1,
            })
          ) {
            throw new Error("Mot de passe non fort");
          }
        }
      },
    },
  },
  expired_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  required_password: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  uniqueTransferId: {
    type: DataTypes.UUID,
    allowNull: false,
    defaultValue: DataTypes.UUIDV4,
  },
});

export default Transfer;
