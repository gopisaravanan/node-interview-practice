/*
QUESTION:

Your Node.js application frequently communicates with a MySQL
database. During high traffic, you notice that the application
opens a new database connection for every incoming request.

This causes connection overhead and eventually results in
database connection limit errors.

How would you optimize database connections?

INTERVIEW ANSWER:

I would use database connection pooling instead of creating
a new connection for every request. A connection pool reuses
existing connections, reducing connection overhead and
improving performance under concurrent traffic.
*/

const express = require('express');
const mysql = require('mysql2/promise');

const app = express();

// Create a reusable connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'company',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// API using the connection pool
app.get('/users', async (req, res) => {
  try {
    const [users] = await pool.query('SELECT * FROM users');

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database error',
    });
  }
});

app.listen(5000);
