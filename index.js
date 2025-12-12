const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

const { Pool } = require('pg');

const pool = new Pool({
    connectionString: "postgresql://health_5cnc_user:AYpumENKLgHM2yw3gCFQiHNe4GnkbGLA@dpg-d4u4quili9vc7387ebs0-a.frankfurt-postgres.render.com/health_5cnc",
    ssl: { rejectUnauthorized: false }
});


// statické soubory (css, js, img…)
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');


// ROUTA: homepage → servíruje views/index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// ROUTA: weightform → servíruje views/weightform.html
app.get('/weightform', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'weightform.html'));
});

// ROUTA: showall  → servíruje views/showall.ejs
app.get('/showall', async (req, res) => {
    const result = await pool.query("SELECT kg FROM weight");
    const weights = result.rows.map(r => r.kg);
    res.render('showall', { weights: weights });
});

// ROUTA: store  → servíruje views/store.ejs
app.get('/store', async (req, res) => {
    const weight = req.query.weight;
    await pool.query("INSERT INTO weight (kg) VALUES ($1)", [weight]);
    res.render('store', { WEIGHT: weight });
});

// start serveru
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
