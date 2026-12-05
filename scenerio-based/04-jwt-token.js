/*
QUESTION:

In your application, users need to log in and access protected
APIs such as their profile and order history.

You don't want users to access these APIs without authentication.
You also don't want to query the database for every request
just to verify whether the user is logged in.

How would you implement authentication in Node.js?

INTERVIEW ANSWER:

I would implement JWT-based authentication. After successful
login, I would generate a signed access token and send it to
the client. For protected APIs, authentication middleware
would verify the token before allowing access.
*/

const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();

app.use(express.json());

const SECRET_KEY = process.env.JWT_SECRET || 'development-secret';

// Login API
app.post('/login', (req, res) => {
  const { username } = req.body;

  // Demo only: replace with database and password verification
  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '15m' });

  res.json({ token });
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token required' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }

    req.user = user;
    next();
  });
};

// Protected API
app.get('/profile', authenticateToken, (req, res) => {
  res.json({
    message: 'Profile fetched successfully',
    user: req.user,
  });
});

app.listen(5000);
