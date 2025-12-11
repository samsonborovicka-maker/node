const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// jediná routa
app.get('/', (req, res) => {
  res.send('Greeting from express');
});

app.listen(port, () => {
  console.log(`Server běží na http://localhost:${port}`);
});
