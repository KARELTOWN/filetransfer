import db from "../models/index.js";
const User = db.User;
export default function userRepository() {
  async function findByEmail(email, scopedPassword = false) {
    if (scopedPassword === true) {
      return await User.scope("withPassword").findOne({ where: { email } });
    } else {
      return await User.findOne({ where: { email } });
    }
  }

  async function findById(id) {
    return await User.findByPk(id);
  }

  async function create(data) {
    return await User.create({ ...data });
  }

  async function update(data, options) {
    return await User.update(data, options);
  }

  return {
    findByEmail,
    findById,
    create,
    update,
  };
}
