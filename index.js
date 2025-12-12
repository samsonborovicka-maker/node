const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// statické soubory (css, js, img…)
app.use(express.static(path.join(__dirname, 'public')));

// ROUTA: homepage → servíruje views/index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// ROUTA: weightform → servíruje views/weightform,html
app.get('/weightform', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'weightform.html'));
});

// ROUTA: showall (zatím placeholder)
app.get('/showall', (req, res) => {
    res.send('Show all weights – placeholder');
});

// ROUTA: store (zatím placeholder)
app.get('/store', (req, res) => {
    res.send('store – placeholder');
});

// start serveru
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
