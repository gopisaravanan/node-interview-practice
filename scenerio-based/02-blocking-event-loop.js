/*
QUESTION:

Your Node.js application handles hundreds of API requests
simultaneously. Suddenly, users report that the application
becomes unresponsive whenever a particular API processes
a large amount of data.

After investigation, you discover that the API performs a
heavy synchronous calculation, blocking other incoming requests.

How would you solve this problem?

INTERVIEW ANSWER:

I would avoid CPU-intensive synchronous operations on the main
event loop because they block other requests. I would move
heavy computations to Worker Threads so the main thread can
continue handling incoming requests.
*/

const express = require('express');
const { Worker } = require('worker_threads');

const app = express();

app.get('/heavy-task', (req, res) => {
  const worker = new Worker('./worker.js');

  worker.on('message', (result) => {
    res.json({ result });
  });

  worker.on('error', (error) => {
    res.status(500).json({ message: error.message });
  });
});

app.listen(5000);

// Create a separate worker.js file:

const { parentPort } = require('worker_threads');

let result = 0;

for (let i = 0; i < 100000000; i++) {
  result += i;
}

parentPort.postMessage(result);
