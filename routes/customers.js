const express = require('express');
const mysql = require('mysql2/promise');
const fs = require('fs');

const router = express.Router();

const dbConfig = {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  ssl: process.env.DB_SSL === 'true'
    ? {
        ca: fs.readFileSync('/etc/ssl/cert.pem')
      }
    : undefined
};

router.get('/', async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM customers');
    await connection.end();
    res.json(rows);
  } catch (error) {
    console.error('Customers error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
