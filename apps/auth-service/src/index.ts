import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

import authRoutes from './routes/auth';
app.use('/auth', authRoutes);

const PORT = process.env.PORT || 3001;

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'auth-service' });
});

app.listen(PORT, () => {
  console.log(`Auth Service is running on port ${PORT}`);
});
