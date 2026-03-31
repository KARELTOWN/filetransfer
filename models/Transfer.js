import { Model } from "sequelize";
import validator from "validator";

export default (sequelize, DataTypes) => {
  class Transfer extends Model {
    static associate(models) {
      this.hasMany(models.File, {
        foreignKey: "transfer_id",
      });
      this.belongsTo(models.User, {
        as: "user_sender",
        foreignKey: "sender",
      });
    }
  }
  Transfer.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      sender: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
      },
      receiver: {
        type: DataTypes.STRING,
        allowNull: false,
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
    },
    {
      tableName: "transfers",
      sequelize,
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
    },
  );
  return Transfer;
};
