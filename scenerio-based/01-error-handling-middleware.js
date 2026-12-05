/*
QUESTION:

In your project, you have developed multiple REST APIs using
Node.js and Express. Recently, your team noticed that different
APIs are returning inconsistent error responses.

For example, one API returns a 500 status with a message,
while another API crashes without sending a proper response.

How would you handle errors consistently across all APIs
without writing try-catch error handling logic repeatedly?

INTERVIEW ANSWER:

I would implement centralized error-handling middleware in Express.
I would pass errors using next(error), and the centralized middleware
would handle them and return a consistent error response.
*/

const express = require('express');
const PORT = 5001;

const app = express();

app.use(express.json());

app.get('/users', (req, res, next) => {
  try {
    throw new Error('unable to fetch users');
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.log(err.message);

  res.status(500).json({
    success: false,
    message: err.message || 'internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening on ${PORT}`);
});
