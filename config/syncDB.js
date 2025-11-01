import db from "../config/db.js";

import User from "../models/User.js";
import File from "../models/File.js";
import ResetPassword from "../models/ResetPassword.js";
import VerifiedCode from "../models/VerifiedCode.js";
import Transfer from "../models/Transfer.js";
export default function syncDB() {
  
  Transfer.belongsTo(User, {
    as: "user_sender",
    foreignKey: "sender",
  });

  File.belongsTo(Transfer, {
    as: "transfer",
    foreignKey: "transferId",
  });

  ResetPassword.belongsTo(User, {
    as: "user",
    foreignKey: "userId",
  });

  User.hasMany(ResetPassword, {
    as: "reset_passwords",
    foreignKey: "userId",
  });

  db.sync({ alter: true })
    .then(() => {
      console.log("BDD modifiée avec succès");
    })
    .catch((error) => {
      console.error("Erreur de modification de la BDD", error);
    });
}
