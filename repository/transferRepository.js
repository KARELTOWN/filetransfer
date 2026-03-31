import db from "../models/index.js";
const Transfer = db.Transfer;

export default function transferRepository() {
  async function findById(id) {
    return await Transfer.scope("withPassword").findByPk(id, {
      include: ["user_sender"],
    });
  }

  async function createTransfers(data, validate = true) {
    return await Transfer.bulkCreate(data, {
      validate,
    });
  }
  return {
    findById,
    createTransfers,
  };
}
