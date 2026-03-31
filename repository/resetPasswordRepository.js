import db from "../models/index.js";
const ResetPassword = db.ResetPassword;
export default function resetPasswordRepository() {
  const findOne = async (options) => {
    return await ResetPassword.findOne(options);
  };

  const create = async (data) => {
    return await ResetPassword.create(data);
  };

  async function update(data) {
    return await ResetPassword.update(data);
  }
  return {
    findOne,
    create,
    update,
  };
}
