import { Model } from "sequelize";
import moment from "moment";

export default (sequelize, DataTypes) => {
  class VerifiedCode extends Model {
    static associate(models) {
      this.belongsTo(models.User, {
        as: "user",
        foreignKey: "userId",
      });
    }
  }
  VerifiedCode.init(
    {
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
    },
    {
      tableName: "verified_codes",
      sequelize,
    },
  );
  return VerifiedCode;
};
