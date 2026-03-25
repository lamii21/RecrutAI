import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

import jobsRoutes from './routes/jobs';
app.use('/jobs', jobsRoutes);

const PORT = Math.max(0, parseInt(process.env.PORT || '3003'));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'jobs-service' });
});

export const server = app.listen(PORT, () => {
  console.log(`Jobs Service is running on port ${PORT}`);
});
