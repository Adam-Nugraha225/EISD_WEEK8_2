const express = require('express');
const cors = require('cors');

const app = express();

// Middleware wajib
app.use(cors());
app.use(express.json());

// In-memory storage
let ideas = [
  { id: 1, text: "Bikin sistem ujian pakai IRT", createdAt: new Date() },
  { id: 2, text: "Deploy Next.js ke Vercel", createdAt: new Date() }
];

// Endpoint 1: Health check
app.get('/', (req, res) => {
  res.send('QuickIdeas API is running smoothly!');
});

// Endpoint 2: Mengambil semua ide
app.get('/api/ideas', (req, res) => {
  res.json(ideas);
});

// Endpoint 3: Menambahkan ide baru ( SUDAH DITAMBAH TIMESTAMP)
app.post('/api/ideas', (req, res) => {
  const { text } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: "Teks ide tidak boleh kosong" });
  }

  const newIdea = {
    id: Date.now(),
    text: text,
    createdAt: new Date() // (TIMESTAMP)
  };
  
  ideas.push(newIdea);
  res.status(201).json(newIdea);
});

// Port
const PORT = process.env.PORT || 5009;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});