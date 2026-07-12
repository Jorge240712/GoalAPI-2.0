const express = require("express");
const router = express.Router();
 
// Importa aquí los datos desde data/tarjetasData.js
// (mismo patrón que usaste en goles.js)
const tarjetas = require("../data/tarjetasData");
 
// ─────────────────────────────────────────────
// TICKET 1 — POST /tarjetas
// Registra una tarjeta nueva. Revisa cómo lo hiciste en goles.js
// con router.post("/", ...) — es el mismo patrón exacto.
router.post("/", (req, res) => {
    let nuevaTarjeta = req.body;
    tarjetas.push(nuevaTarjeta);
    res.status(201).json({ mensaje: "Tarjeta Registrada", tarjetas: nuevaTarjeta });
});
 
// ─────────────────────────────────────────────
// TICKET 2 — GET /tarjetas
// Devuelve todas las tarjetas registradas.
router.get("/", (req, res) => {
// TODO: responde con el array completo de goles
    res.json(tarjetas);
});

 
// TICKET 3
router.get("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let tarjeta = tarjetas.find(n => n.id === id);

    if (!tarjeta) {
        return res.status(404).json({ error: "Tarjeta no encontrada" });
    }

    res.json(tarjeta);
});

// TICKET 4
router.put("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let indice = tarjetas.findIndex(n => n.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: "Tarjeta no encontrada" });
    }

    tarjetas[indice] = { id, ...req.body };
    res.json({ mensaje: "Tarjeta actualizada", tarjeta: tarjetas[indice] });
});

// TICKET 5
router.delete("/:id", (req, res) => {
    let id = parseInt(req.params.id);
    let indice = tarjetas.findIndex(n => n.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: "Tarjeta no encontrada" });
    }

    let tarjetaEliminada = tarjetas.splice(indice, 1);
    res.json({ mensaje: "Tarjeta eliminada", tarjeta: tarjetaEliminada[0] });
});

// BONUS
router.get("/tipo/:tipo", (req, res) => {
    const tipo = req.params.tipo;
    const tarjetasFiltradas = tarjetas.filter(t => t.tipo === tipo);
    res.json(tarjetasFiltradas);
});
 
module.exports = router;