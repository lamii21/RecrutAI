import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

import userRoutes from './routes/user';
app.use('/users', userRoutes);

const PORT = process.env.PORT || 3002;

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'user-service' });
});

app.listen(PORT, () => {
  console.log(`User Service is running on port ${PORT}`);
});
