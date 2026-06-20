import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AiService } from './ai.service';

// Load .env relative to the server folder or from root
dotenv.config({ path: '../.env' });
dotenv.config(); // fallback

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const responseText = await AiService.generateCoachResponse(message, context || {});
    
    res.json({ reply: responseText });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/audit', async (req, res) => {
  try {
    const { context } = req.body;
    
    if (!context) {
      return res.status(400).json({ error: 'Context is required' });
    }

    const responseText = await AiService.generateCarbonAudit(context);
    
    res.json({ reply: responseText });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`ECOQUEST API Server running on http://localhost:${PORT}`);
  });
}

export { app };
