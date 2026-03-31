import db from "../models/index.js";
const VerifiedCode = db.VerifiedCode;
export default function verifiedCodeRepository() {
  async function findOne(code, userId) {
    return await VerifiedCode.findOne({
      where: {
        code: code,
        userId: userId,
        used_at: null,
        type: "register",
      },
    });
  }

  async function create(data) {
    return await VerifiedCode.create(data);
  }

  async function update(data, options) {
    return await VerifiedCode.update(data, options);
  }
  return {
    findOne,
    create,
    update,
  };
}
