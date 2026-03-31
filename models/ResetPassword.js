import { Model } from "sequelize";
import moment from "moment";

export default (sequelize, DataTypes) => {
  class ResetPassword extends Model {
    static associate(models) {
      this.belongsTo(models.User, {
        as: "user",
        foreignKey: "userId",
      });
    }
  }
  ResetPassword.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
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
    },
    {
      tableName: "reset_passwords",
      sequelize,
    },
  );
  return ResetPassword;
};
