/*
QUESTION:

You are developing an online car auction platform.

Users should be able to:
- View available cars.
- Place bids.
- See the current highest bid.
- Receive live bid updates.
- View auction history.

How would you design the application architecture?

INTERVIEW ANSWER:

I would use React for the frontend, Node.js and Express
for REST APIs, and PostgreSQL for auction and bid data.
I would use Socket.IO for real-time bid updates and Redis
for caching and cross-instance messaging when scaling.
*/

// Express + Socket.IO example

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: 'http://localhost:5173' },
});

io.on('connection', (socket) => {
  socket.on('join-auction', (auctionId) => {
    socket.join(`auction-${auctionId}`);
  });
});

// After a bid is successfully committed to the database:
function broadcastBid(auctionId, bid) {
  io.to(`auction-${auctionId}`).emit('new-bid', bid);
}

server.listen(5000);
