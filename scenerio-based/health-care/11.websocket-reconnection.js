/*
QUESTION:

A user is watching a live auction.
Suddenly, their internet connection disconnects.
During that time, other users place multiple bids.

When the user reconnects, their screen still displays
the previous highest bid.

How would you solve this problem?

INTERVIEW ANSWER:

I would treat the database as the source of truth.
When the user reconnects, I would call an API to fetch
the latest auction state and update the UI. Socket.IO
would then continue delivering live updates.
*/

// Backend API

app.get('/api/auctions/:id', async (req, res) => {
  const [rows] = await db.execute(
    `SELECT id, highest_bid, status
     FROM auctions
     WHERE id = ?`,
    [req.params.id]
  );

  if (!rows.length) {
    return res.status(404).json({ message: 'Auction not found' });
  }

  res.json(rows[0]);
});

// React frontend

useEffect(() => {
  const refreshAuction = async () => {
    const response = await fetch(`/api/auctions/${auctionId}`);
    const auction = await response.json();

    setHighestBid(auction.highest_bid);
  };

  socket.on('connect', refreshAuction);

  if (socket.connected) {
    refreshAuction();
  }

  return () => {
    socket.off('connect', refreshAuction);
  };
}, [auctionId]);
