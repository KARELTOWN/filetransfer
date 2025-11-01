import db from "../config/db.js";
import { DataTypes } from "sequelize";
import Transfer from "./Transfer.js";
const File = db.define("File", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  original_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  path: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  transfer_id: {
    type: DataTypes.UUID,
    allowNull: false,
  }
});

export default File;
