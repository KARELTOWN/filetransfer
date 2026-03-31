import db from "../models/index.js";
const File = db.File;

export default function fileRepository() {
  async function findById(id) {
    return await File.findByPk(id);
  }
  async function findAll(options) {
    try {
      console.log("options", options);
      return await File.findAll(options);
    } catch (err) {
      throw err;
    }
  }
  async function createFiles(data, validate = true) {
    return await File.bulkCreate(data, {
      validate,
    });
  }
  return {
    findById,
    createFiles,
    findAll,
  };
}
