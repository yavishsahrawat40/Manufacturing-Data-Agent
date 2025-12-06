import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { Ollama } from 'ollama';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import Feedback from './models/Feedback.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB Connection Error:', err));

// Ollama Setup
const ollama = new Ollama({ host: 'http://127.0.0.1:11434' });

// Load Data
const dataPath = path.join(__dirname, 'data.json');
let manufacturingData = {};
try {
  const rawData = fs.readFileSync(dataPath, 'utf8');
  manufacturingData = JSON.parse(rawData);
} catch (err) {
  console.error('Error reading data.json:', err);
}

// System Prompt
const systemPrompt = `You are a helpful Manufacturing AI Assistant.
You have access to the following manufacturing data:
${JSON.stringify(manufacturingData, null, 2)}

Answer questions specifically based on this data.
If the answer is not in the data, say "I don't have that information in my records."
Do not make up information.
Keep answers concise and helpful.`;

// Routes

// Chat Endpoint
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // Format history for Ollama
    const contextMessages = history ? history.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text
    })) : [];

    const messages = [
      { role: 'system', content: systemPrompt },
      ...contextMessages,
      { role: 'user', content: message }
    ];

    const response = await ollama.chat({
      model: 'llama3.2',
      messages: messages,
    });

    res.json({ response: response.message.content });
  } catch (error) {
    console.error('Ollama Error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

// Feedback Endpoint
app.post('/api/feedback', async (req, res) => {
  const { query, response } = req.body;

  if (!query || !response) {
    return res.status(400).json({ error: 'Query and response are required' });
  }

  try {
    const feedback = new Feedback({
      query,
      response,
      status: 'failed'
    });
    await feedback.save();
    res.status(201).json({ message: 'Feedback saved successfully' });
  } catch (error) {
    console.error('Feedback Error:', error);
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
