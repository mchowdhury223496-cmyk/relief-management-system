/**
 * Database connection using mysql2/promise
 * Exports a connection pool for use across controllers.
 */
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "relief_system",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
