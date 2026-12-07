/*
QUESTION:

In an e-commerce application, a customer clicks the payment
button five times because the page is loading slowly.

The backend receives five payment requests, potentially
charging the customer multiple times.

How would you prevent duplicate payments?

INTERVIEW ANSWER:

I would implement idempotency using a unique idempotency key.
The backend would process the first request and store its
result. Repeated requests with the same key would return
the existing result instead of processing another payment.
*/

// Simplified example using an idempotency table

app.post('/api/payment', async (req, res) => {
  const key = req.headers['idempotency-key'];

  if (!key) {
    return res.status(400).json({
      message: 'Idempotency key required',
    });
  }

  // The key must have a UNIQUE constraint in the database.
  const [existing] = await db.execute(
    'SELECT response_data FROM idempotency_keys WHERE idempotency_key = ?',
    [key]
  );

  if (existing.length) {
    return res.json(JSON.parse(existing[0].response_data));
  }

  // In production, payment creation and key storage
  // must be handled atomically in a transaction.
  const paymentResult = await paymentService.createPayment(req.body);

  await db.execute(
    `INSERT INTO idempotency_keys
     (idempotency_key, response_data)
     VALUES (?, ?)`,
    [key, JSON.stringify(paymentResult)]
  );

  res.json(paymentResult);
});
