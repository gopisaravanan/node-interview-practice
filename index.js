const express = require('express');
const logger = require('./middleware/logger');

const PORT = 5001;

const app = express();
app.use(express.json());
app.use(logger);

app.get('/health', (req, res) => {
  res.send('Apllication is running');
});

app.get('/api/users', (req, res) => {
  res.json({
    data: [
      {
        id: 1,
        name: 'Gopi',
        age: 28,
      },
      {
        id: 2,
        name: 'Saravanan',
        age: 27,
      },
    ],
  });
});

app.listen(PORT, () => {
  console.log(`server listening ${PORT}`);
});
