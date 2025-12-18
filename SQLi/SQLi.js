const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const port = 5050;

app.use(express.json());

// Datenbank erstellen (im Speicher für schnelles Testen oder als Datei)
const db = new sqlite3.Database('./database.db');

// Initialisierung: Tabelle erstellen und einen User einfügen
db.serialize(() => {
    db.run("DROP TABLE IF EXISTS user"); // Reset bei jedem Serverstart
    db.run("CREATE TABLE user (username TEXT, password TEXT)");
    console.log("Datenbank bereit: Tabelle 'user' wurde erstellt.");
});

// 1. Der verwundbare Endpoint
app.post('/createUser', (req, res) => {
    const { username, password } = req.body;

/*
{
    "username": "Hacker",
    "password": "12'); DROP TABLE user; --"
}
*/

    // Gefährliche String-Verkettung
    const sqlQuery = `INSERT INTO user (username, password) VALUES ('${username}', '${password}');`;

    console.log("Führe aus: " + sqlQuery);

    // db.exec erlaubt das Ausführen von mehreren Befehlen (Stacked Queries)
    db.exec(sqlQuery, (err) => {
        if (err) {
            return res.status(500).send("Datenbankfehler: " + err.message);
        }
        res.status(200).send("Befehl wurde an die DB gesendet.");
    });
});

// 2. Check-Endpoint: Existiert die Tabelle noch?
app.get('/check', (req, res) => {
    db.all("SELECT * FROM user", [], (err, rows) => {
        if (err) {
            return res.status(500).send("❌ TABELLE WURDE GELÖSCHT! Fehler: " + err.message);
        }
        res.status(200).send("✅ Tabelle existiert noch. Einträge: " + JSON.stringify(rows));
    });
});

app.listen(port, () => {
    console.log(`-------------------------------------------------`);
    console.log(`Demo-Server läuft auf http://localhost:${port}`);
    console.log(`1. Prüfen: http://localhost:${port}/check`);
    console.log(`2. Angreifen via POST auf /createUser`);
    console.log(`-------------------------------------------------`);
});