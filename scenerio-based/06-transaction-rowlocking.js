/*
QUESTION:

In your e-commerce application, two customers try to purchase
the last available product at almost the same time.

Both requests read the product stock as 1 before either request
updates the database. As a result, both customers successfully
place orders, causing the stock to become negative.

How would you prevent this race condition?

INTERVIEW ANSWER:

I would handle this at the database level using transactions
and row locking, or an atomic conditional update. This ensures
only one request can successfully purchase the last available item.
*/

const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'shop',
});

app.post('/purchase/:productId', async (req, res) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [result] = await connection.execute(
      `UPDATE products
       SET stock = stock - 1
       WHERE id = ? AND stock > 0`,
      [req.params.productId]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return res.status(409).json({
        message: 'Product is out of stock',
      });
    }

    await connection.commit();

    res.json({ message: 'Purchase successful' });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: 'Purchase failed' });
  } finally {
    connection.release();
  }
});

app.listen(5000);
