const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Liga ao ficheiro SQLite que criaste na pasta backend
const db = new sqlite3.Database('./Cafetaria.db', (err) => {
    if (err) {
        console.error("❌ Erro ao abrir a base de dados SQLite:", err.message);
    } else {
        console.log("✅ Conectado ao SQLite (Cafetaria.db)");
    }
});

// Rota para buscar os produtos
app.get('/api/produtos', (req, res) => {
    const sql = "SELECT * FROM Produtos";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server: http://localhost:${PORT}`);
});