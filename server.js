const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const dataPath = path.join(__dirname, 'movies_metadata.json');
const movies = JSON.parse(fs.readFileSync(dataPath, 'utf8')).map(m => ({
  ...m,
  id: String(m.id)
}));

app.get('/api/movies', (req, res) => {
  const list = movies.map(m => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average
  }));
  res.json(list);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === req.params.id);
  if (!movie) return res.status(404).json({ error: 'Not found' });
  res.json(movie);
});

const PORT = 3001;
app.listen(PORT, () => console.log('Server running on port', PORT));
