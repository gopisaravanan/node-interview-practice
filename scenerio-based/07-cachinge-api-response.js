/*
QUESTION:

Your application has a product listing API that receives
thousands of requests every minute.

The API fetches the same product information from the database
for every request, increasing database load and response time.

How would you improve API performance without querying the
database every time?

INTERVIEW ANSWER:

I would implement caching using Redis. Frequently requested
data can be stored in Redis with a suitable expiration time,
allowing the API to return cached results instead of querying
the database repeatedly.
*/

const express = require('express');
const { createClient } = require('redis');

const app = express();

const redisClient = createClient({
  url: 'redis://localhost:6379',
});

async function startServer() {
  await redisClient.connect();

  app.get('/products', async (req, res) => {
    try {
      const cachedProducts = await redisClient.get('products');

      if (cachedProducts) {
        return res.json({
          source: 'cache',
          data: JSON.parse(cachedProducts),
        });
      }

      // Demo data: replace with a database query
      const products = [
        { id: 1, name: 'Laptop' },
        { id: 2, name: 'Mobile' },
      ];

      await redisClient.setEx('products', 60, JSON.stringify(products));

      res.json({
        source: 'database',
        data: products,
      });
    } catch (error) {
      res.status(500).json({ message: 'Something went wrong' });
    }
  });

  app.listen(5000);
}

startServer();
