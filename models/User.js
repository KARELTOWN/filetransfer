import db from "../config/db.js";
import { DataTypes } from "sequelize";
import validator from "validator";
import File from "./File.js";

const User = db.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    firstname: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        customFN(value) {
          if (value.length < 2) {
            throw new Error("Le prénom doit avoir au moins 2 caractères");
          }
        },
      },
    },
    lastname: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        customLN(value) {
          if (value.length < 2) {
            throw new Error("Le Nom doit avoir au moins 2 caractères");
          }
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        customPasswordValidator(value) {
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
        },
      },
    },
    email_verified_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    avatarId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    defaultScope: {
      attributes: { exclude: ["password"] },
    },
  }
);

export default User;
