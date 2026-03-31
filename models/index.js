'use strict';
import fs from 'fs'
import path from 'path'
import Sequelize, { DataTypes } from 'sequelize';
import process from 'process';
import { fileURLToPath, pathToFileURL } from 'url';

import User from './User.js';
import VerifiedCode from './VerifiedCode.js';
import ResetPassword from './ResetPassword.js';
import File from './File.js';
import Transfer from './Transfer.js'

const __filename = fileURLToPath(import.meta.url)
const basename = path.basename(__filename);
const __dirname = path.dirname(__filename)

const env = process.env.NODE_ENV || 'development';
const config = fs.readFileSync(path.join(__dirname, '/../config/config.json'), 'utf-8')
const configData = JSON.parse(config)
const configDB = configData[env]

const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize= new Sequelize(
    configDB.database,
    configDB.username,
    configDB.password,
    {
      host: configDB.host,
      port: configDB.port,
      dialect: configDB.dialect,
    }
  );
}

db.User = User(sequelize, DataTypes);
db.VerifiedCode = VerifiedCode(sequelize, DataTypes);
db.ResetPassword = ResetPassword(sequelize, DataTypes);
db.File = File(sequelize, DataTypes);
db.Transfer = Transfer(sequelize, DataTypes);

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db