import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import contactRoutes from './routes/contactRoutes.js';

const app = express();
const port = process.env.PORT || 5000;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(
  cors({
    origin: clientUrl
  })
);
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({
    success: true,
    database: mongoose.connection.readyState === 1 ? 'connected' : 'fallback-json'
  });
});

app.use('/api', contactRoutes);

async function connectDatabase() {
  if (!process.env.MONGO_URI) {
    console.log('MongoDB not configured. Falling back to local JSON storage.');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    console.error('MongoDB connection failed. Using local JSON fallback.', error.message);
  }
}

async function startServer() {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Portfolio API running on http://localhost:${port}`);
  });
}

startServer();
