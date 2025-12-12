const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// landing
app.get('/', (req, res) => {
  res.send('Nazdar z routy landing');
});

// weightform
app.get('/weightform', (req, res) => {
  res.send('Nazdar z routy weightform');
});

// showall
app.get('/showall', (req, res) => {
  res.send('Nazdar z routy showall');
});

// store
app.get('/store', (req, res) => {
  const weight = req.query.weight;
  res.send(`Nazdar z routy store, weight=${weight}`);
});

app.listen(port, () => {
  console.log(`Server běží na http://localhost:${port}`);
});