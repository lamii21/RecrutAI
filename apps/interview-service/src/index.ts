import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { processAudioInput } from './services/aiManager';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log('Client connected to Interview WebSockets:', socket.id);

  socket.on('start_interview', (data) => {
    console.log('Starting interview session for candidate:', data.candidateId);
    socket.emit('interview_started', {
      message: 'Bienvenue. Je suis l\'IA RecrutAI. Parlez-moi de votre expérience ?',
      audioUrl: 'https://example.com/api/audio/welcome.mp3' // Mock TTS output
    });
  });

  socket.on('audio_chunk', async (data) => {
    // 1. Send Audio to STT (Whisper)
    // 2. STT -> text -> Send to GPT-4o
    // 3. GPT-4o -> response text -> TTS (ElevenLabs) -> audio stream
    const aiResponse = await processAudioInput(data);
    
    socket.emit('ai_response', aiResponse);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

app.get('/health', (req, res) => res.json({ status: 'OK', service: 'interview-service' }));

const PORT = Math.max(0, parseInt(process.env.PORT || '3004'));
server.listen(PORT, () => {
  console.log(`Interview Service running on port ${PORT}`);
});
