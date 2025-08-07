import dotenv from 'dotenv';
dotenv.config();

import { Sequelize } from 'sequelize';

console.log('DB_NAME:', process.env.DB_NAME); // <--- Esto


export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  '',
  {
    host: process.env.DB_HOST,
    dialect: 'mysql'
  }
);

export default sequelize;