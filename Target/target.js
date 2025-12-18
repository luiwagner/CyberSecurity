const express = require('express');
const app = express();
const port = 80;

app.use(express.json());

var connections = 0;

app.get('/', (req, res) => {
    connections++;

    res.status(200).send(
       'Bisherige Verbindungen: ' + connections
    );
});

app.listen(port, () => {
    console.log(`Target läuft auf http://localhost:${80}`);
});