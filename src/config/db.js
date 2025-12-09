import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

import { Sequelize, DataTypes } from 'sequelize';
import path from 'path';
import url from 'url';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const {
  DB_HOST = 'localhost',
  DB_USER = 'root',
  DB_PASS = 'root',
  DB_NAME = 'database',
  DB_PORT = 3306,
} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  logging: false,
  define: {
    underscored: true,
  },
});

async function initModels() {
  // Dynamically import model definitions to avoid circular imports
  const userPath = pathToFileURL(path.join(__dirname, '..', 'models', 'UserModel.js')).href;
  const storePath = pathToFileURL(path.join(__dirname, '..', 'models', 'StoreModel.js')).href;
  const ratingPath = pathToFileURL(path.join(__dirname, '..', 'models', 'RatingModel.js')).href;

  const userDef = (await import(userPath)).default;
  const storeDef = (await import(storePath)).default;
  const ratingDef = (await import(ratingPath)).default;

  const User = userDef(sequelize, DataTypes);
  const Store = storeDef(sequelize, DataTypes);
  const Rating = ratingDef(sequelize, DataTypes);

  // Associations
  User.hasMany(Store, { foreignKey: 'ownerId', as: 'stores' });
  Store.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

  User.hasMany(Rating, { foreignKey: 'userId', as: 'ratings' });
  Rating.belongsTo(User, { foreignKey: 'userId', as: 'user' });

  Store.hasMany(Rating, { foreignKey: 'storeId', as: 'ratings' });
  Rating.belongsTo(Store, { foreignKey: 'storeId', as: 'store' });

  return { User, Store, Rating };
}

export async function connectDB() {
  try {
    await sequelize.authenticate();
    await initModels();
    await sequelize.sync();
    console.log('MySQL database connected and models synced');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
}

export default connectDB;