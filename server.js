const express = require("express");
const cors = require("cors");
const CryptoJS = require("crypto-js");

const app = express();
app.use(cors());
app.use(express.json());

let database = [];

// Generar huella (hash)
function generarHuella(data) {
    return CryptoJS.SHA256(data).toString();
}

// ENROLAR
app.post("/enrolar", (req, res) => {
    const { name, id, photo } = req.body;

    const fingerprint = generarHuella(id.trim());

    database.push({ name, id, photo, fingerprint });

    console.log("Registrado:", database);

    res.json({ message: "Huella registrada ✅" });
});

// AUTENTICAR
app.post("/autenticar", (req, res) => {
    const { intento } = req.body;

    const user = database.find(u => u.fingerprint === intento);

    if (user) {
        res.json({ success: true, user });
    } else {
        res.json({ success: false });
    }
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));