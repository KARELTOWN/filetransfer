import { Model } from "sequelize";
import validator from "validator";

export default (sequelize, DataTypes) => {
  class User extends Model {
    getEmail() {
      return this.email;
    }
    static associate(models) {
      this.hasMany(models.Transfer, {
        foreignKey: "sender",
      });
      this.hasMany(models.ResetPassword, {
        as: "reset_passwords",
        foreignKey: "userId",
      });
      this.hasMany(models.VerifiedCode, {
        as: "verified_codes",
        foreignKey: "userId",
      });
    }
  }
  User.init(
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
    },
    {
      defaultScope: {
        attributes: { exclude: ["password"] },
      },
      scopes: {
        withPassword: {
          attributes: {
            include: ["password"],
          },
        },
      },
      tableName: "users",
      sequelize,
    },
  );

  User.beforeCreate("crypt-password", async (user) => {
    const bcrypt = await import("bcrypt");
    user.password = await bcrypt.hash(
      user.password,
      parseInt(process.env.SALT_ROUND),
    );
  });
  return User;
};
