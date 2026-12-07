/*
QUESTION:

An online car auction currently has a highest bid of ₹10 lakh.

Two users simultaneously place bids:
User A: ₹10.5 lakh
User B: ₹11 lakh

Both requests read the old highest bid of ₹10 lakh.
How would you ensure that the correct highest bid is stored
and invalid bids are rejected?

INTERVIEW ANSWER:

I would use a database transaction with SELECT FOR UPDATE
to lock the auction record. Each request would validate its
bid against the latest committed bid before inserting it.
This prevents concurrent requests from accepting stale bids.
*/

// MySQL transaction example

async function placeBid(auctionId, userId, bidAmount) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [auctions] = await connection.execute(
      `SELECT highest_bid, status
       FROM auctions
       WHERE id = ?
       FOR UPDATE`,
      [auctionId]
    );

    if (!auctions.length || auctions[0].status !== 'OPEN') {
      throw new Error('Auction is not available');
    }

    if (bidAmount <= auctions[0].highest_bid) {
      throw new Error('Bid must be higher than current bid');
    }

    await connection.execute(
      `INSERT INTO bids (auction_id, user_id, amount)
       VALUES (?, ?, ?)`,
      [auctionId, userId, bidAmount]
    );

    await connection.execute(
      `UPDATE auctions
       SET highest_bid = ?
       WHERE id = ?`,
      [bidAmount, auctionId]
    );

    await connection.commit();

    return { success: true };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
