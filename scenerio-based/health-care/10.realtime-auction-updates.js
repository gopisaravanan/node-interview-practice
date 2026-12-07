/*
QUESTION:

A user places a bid of ₹15 lakh in an online auction.
Around 500 users are watching the same auction.

How would you immediately update the highest bid on
all 500 users' screens without requiring them to refresh?

INTERVIEW ANSWER:

After validating and saving the bid successfully in the
database, I would broadcast the updated bid using Socket.IO.
All users connected to that auction room would receive
the update in real time.
*/

// Backend: emit only after successful database update

io.to(`auction-${auctionId}`).emit('new-bid', {
  auctionId,
  amount: 1500000,
});

// React frontend

useEffect(() => {
  socket.emit('join-auction', auctionId);

  const handleNewBid = (bid) => {
    setHighestBid(bid.amount);
  };

  socket.on('new-bid', handleNewBid);

  return () => {
    socket.off('new-bid', handleNewBid);
  };
}, [auctionId]);
