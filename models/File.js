import { Model } from "sequelize";
export default (sequelize, DataTypes) => {
  class File extends Model {
    getKey() {
      return this.key;
    }
    getOriginalName() {
      return this.original_name;
    }
    getMimetype() {
      return this.mimetype;
    }

    static associate(models) {
      this.belongsTo(models.Transfer, {
          as: "transfer",
          foreignKey: "transfer_id",
        });
    }
  }
  File.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      key: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      original_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      mimetype: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      transfer_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "transfers",
          key: "id",
        },
      },
    },
    {
      tableName: "files",
      sequelize,
    },
  );

  return File;
};
