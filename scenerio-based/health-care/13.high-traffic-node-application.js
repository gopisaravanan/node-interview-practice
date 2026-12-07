/*
QUESTION:

Your application normally receives 500 requests per minute.
Suddenly, a marketing campaign brings 10,000 concurrent users.

API response times increase, database connections become
exhausted, and some requests start timing out.

How would you improve the application's scalability?

INTERVIEW ANSWER:

I would horizontally scale Node.js instances behind a load
balancer, optimize database queries, use Redis caching,
configure connection pooling and move time-consuming
operations to background queues. I would also monitor
CPU, memory and API latency to identify bottlenecks.
*/

// Basic health endpoint for monitoring

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
  });
});
