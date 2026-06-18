import express from 'express';
import path from 'path';

const __dirname = path.dirname(new URL(import.meta.url).pathname);

const app = express();

app.use(express.json());

// In-memory message store
let messages = [];
let nextId = 1;

function addMessage(text) {
  const message = {
    id: String(nextId++),
    text,
    createdAt: new Date().toISOString(),
  };
  messages.push(message);
  return message;
}

function listMessages() {
  return messages
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// Routes

// Health check (root level, not under /api)
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// GET /api/messages — list all messages sorted newest first
app.get('/api/messages', (req, res) => {
  res.json(listMessages());
});

// POST /api/messages — create a new message
app.post('/api/messages', (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'Text must not be empty' });
  }

  const message = addMessage(text.trim());
  return res.status(201).json(message);
});

// Static file serving
app.use(express.static(path.join(__dirname, 'public')));

// SPA fallback — MUST be LAST, after all routes and static
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Listen
const PORT = process.env.PORT || 80;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
