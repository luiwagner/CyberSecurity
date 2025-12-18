const express = require('express');
const ip = require('ip');

const app = express();
const port = 8080;

// Middleware, um JSON-Daten im Body zu verstehen (parsen)
app.use(express.json());

var currentIp = ip.address()

// Der POST-Endpoint
app.get('/', (req, res) => {
    res.status(200).send(
       "http://"+currentIp+":3300"
    );
});

app.get('/superGeheimesPasswort', (req, res) => {
    res.status(200).send(
       "DasDarfKeinerErfahren"
    );
});

// Server starten
app.listen(port, () => {
    console.log(`Master läuft auf http://localhost:${8080}`);
});