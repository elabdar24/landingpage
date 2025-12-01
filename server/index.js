
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Get all subscribers
app.get('/api/subscribers', async (req, res) => {
  try {
    const subscribers = await prisma.subscriber.findMany({
      orderBy: { createdAt: 'desc' }
    });
    // Map to match frontend expected interface
    const formatted = subscribers.map(s => ({
      email: s.email,
      timestamp: s.createdAt, // Prisma returns Date objects
      userAgent: s.userAgent
    }));
    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch subscribers' });
  }
});

// Add subscriber
app.post('/api/subscribers', async (req, res) => {
  const { email, userAgent } = req.body;
  try {
    const newSubscriber = await prisma.subscriber.create({
      data: {
        email,
        userAgent,
      },
    });
    res.json(newSubscriber);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Failed to create subscriber' });
  }
});

// Clear all (admin only)
app.delete('/api/subscribers', async (req, res) => {
  try {
    await prisma.subscriber.deleteMany();
    res.json({ message: 'All subscribers deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete subscribers' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
