import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Mock Routes for Admin Dashboard
app.get('/metrics/platform', (req, res) => {
  res.json({
    totalUsers: 15420,
    totalInterviews: 840,
    aiCostMetrics: { openai: '$340.50', elevenlabs: '$120.00' },
    activeJobs: 145
  });
});

app.get('/audit', (req, res) => {
  res.json([{ id: 1, action: 'DATA_EXPORT', user: 'candidat@email.com', date: new Date() }]);
});

const PORT = Math.max(0, parseInt(process.env.PORT || '3005'));
app.listen(PORT, () => console.log(`Admin Service is running on port ${PORT}`));
