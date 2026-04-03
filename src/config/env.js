const dotenv = require('dotenv');

dotenv.config();

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const dbPort = Number.parseInt(process.env.DB_PORT ?? '5432', 10);

if (!Number.isInteger(port) || port <= 0) {
  throw new Error('PORT must be a positive integer.');
}

if (!Number.isInteger(dbPort) || dbPort <= 0) {
  throw new Error('DB_PORT must be a positive integer.');
}

const dbHost = process.env.DB_HOST ?? 'localhost';
const dbUser = process.env.DB_USER ?? 'postgres';
const dbPassword = process.env.DB_PASSWORD;
const dbName = process.env.DB_NAME;

if (!dbPassword) {
  throw new Error('DB_PASSWORD is required.');
}

if (!dbName) {
  throw new Error('DB_NAME is required.');
}

module.exports = {
  port,
  db: {
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: dbName,
  },
};