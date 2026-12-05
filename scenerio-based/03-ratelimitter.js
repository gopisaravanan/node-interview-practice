/*
QUESTION:

Your company has developed a public API used by multiple
external clients. Recently, one client started sending
thousands of requests within a few minutes.

This increased server load and affected the performance
of other users.

How would you prevent a single client from sending too many
requests within a specific time period?

INTERVIEW ANSWER:

I would implement rate limiting using middleware such as
express-rate-limit. It allows me to restrict the number of
requests from a client within a defined time window and
return HTTP 429 when the limit is exceeded.
*/

const express = require('express');
const rateLimit = require('express-rate-limit');
const PORT = 5001;

const app = express();

app.use(express.json());

const limitter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: 'Too many requests',
  },
});

app.use('/api', limitter);

app.get('/api/login', (req, res) => {
  console.log('Login route hit');

  res.json({
    success: true,
    message: 'logged in',
  });
});

// app.get('/login', handleLogin);
// app.get('/api/login', handleLogin);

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
