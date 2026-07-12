const express = require("express");
const router = express.Router();

// Importamos los datos desde el almacén
const goles = require("../data/registros");

// ─────────────────────────────────────────────
// TICKET 1 — GET /goles
// Cuando alguien consulte esta ruta, debe recibir
// todos los goles registrados hasta el momento.
//
// 💡 Pista: usa res.json() y pásale el array goles
// ─────────────────────────────────────────────
router.get("/", (req, res) => {
// TODO: responde con el array completo de goles
    res.json(goles);
});

// ─────────────────────────────────────────────
// TICKET 2 — POST /goles
// Cuando un periodista registre un gol nuevo,
// esta ruta lo recibe y lo agrega al array.
//
// 💡 Pista 1: los datos del gol llegan en req.body
// 💡 Pista 2: usa goles.push() para agregarlo al array
// 💡 Pista 3: responde con status 201 y el gol que se registró
// ─────────────────────────────────────────────
router.post("/", (req, res) => {
// TODO: guarda req.body en una variable llamada nuevoGol
    let nuevoGol = req.body;
// TODO: agrega nuevoGol al array goles con push
    goles.push(nuevoGol);
// TODO: responde con status 201 y un objeto así:
//       { mensaje: "Gol registrado", gol: nuevoGol }
    res.status(201).json({ mensaje: "Gol registrado", gol: nuevoGol });
});

// ─────────────────────────────────────────────
// 🔥 BONUS — GET /goles/seleccion/:nombre
// Filtra y devuelve solo los goles de la selección
// que llegue en la URL.
//
// 💡 Pista 1: el nombre llega en req.params.nombre
// 💡 Pista 2: ya usaste .filter() en Fase 1 — es lo mismo aquí
// 💡 Pista 3: si no hay goles de esa selección, responde con un array vacío []
// ─────────────────────────────────────────────
router.get("/seleccion/:nombre", (req, res) => {
// TODO: guarda req.params.nombre en una variable
    let nombreSeleccion = req.params.nombre;
// TODO: filtra el array goles donde seleccion === el nombre recibido
    let golesFiltrados = goles.filter(gol => gol.seleccion === nombreSeleccion);
// TODO: responde con los goles filtrados
    res.json(golesFiltrados);
});

// ─────────────────────────────────────────────
// 🎫 TICKET 1 — PUT /goles/:id
// El árbitro se equivocó en el minuto o el jugador de un gol.
// Debes reemplazar el gol completo con los datos nuevos que llegan
// en req.body, manteniendo el mismo id.
//
// Pasos:
// 1. Convierte req.params.id a número con parseInt()
// 2. Busca la POSICIÓN del gol en el array con findIndex()
//    (no uses find() — necesitas la posición, no solo el objeto)
// 3. Si la posición es -1, el gol no existe: responde 404
//    con res.status(404).json({ error: "..." })
// 4. Si existe, reemplaza goles[posicion] con un objeto nuevo que
//    combine el id (de la URL) con los datos del body (spread ...)
// 5. Responde con res.json() confirmando la corrección
 
router.put("/:id", (req, res) => {
  // tu código aquí
  let id = parseInt(req.params.id);
  let indice = goles.findIndex(n => n.id === id);

  if(indice === -1){
    return res.status(404).json({ error: "Gol no encontrado" });
  }

  goles[indice] = { id, ...req.body };
  res.json({ mensaje: "Gol corregido", gol: goles[indice] });
});
 
// ─────────────────────────────────────────────
// 🎫 TICKET 2 — DELETE /goles/:id
// El VAR anuló el gol. Debes eliminarlo del array por completo.
//
// Pasos:
// 1. Convierte req.params.id a número con parseInt()
// 2. Busca la POSICIÓN del gol con findIndex()
// 3. Si la posición es -1, responde 404
// 4. Si existe, usa goles.splice(posicion, 1) para eliminarlo
//    (splice devuelve un array con el elemento eliminado)
// 5. Responde con res.json() confirmando la anulación
 
router.delete("/:id", (req, res) => {
  // tu código aquí
  let id = parseInt(req.params.id);
  let indice = goles.findIndex(n => n.id === id);

  if(indice === -1){
    return res.status(404).json({ error: "Gol no encontrado"});
  }

  let golEliminado = goles.splice(indice, 1);
  res.json({ mensaje: "Gol eliminado", gol: golEliminado[0] });
});
 
// ─────────────────────────────────────────────
// 🔥 EXTRA 1 (opcional) — GET /goles/ordenados
// Devuelve una copia de los goles ordenada por minuto, de menor a
// mayor. Usa sort() con función de comparación (a.minuto - b.minuto).
// Pista: haz una copia del array antes de ordenar ([...goles]) para
// no alterar el orden original.
 
router.get("/ordenados", (req, res) => {
  // tu código aquí
    let golesOrdenados = [...goles].sort((a, b) => a.minuto - b.minuto);
    res.json({ goles: golesOrdenados });
});
 
// ─────────────────────────────────────────────
// 🔥 EXTRA 2 (opcional) — GET /goles/estadisticas
// Devuelve un objeto con dos datos:
//   - total: cuántos goles hay (goles.length)
//   - golMasTardio: el minuto más alto entre todos los goles
// Pista: puedes resolver golMasTardio con reduce(), comparando el
// minuto acumulado contra el minuto de cada gol.
 
router.get("/estadisticas", (req, res) => {
  // tu código aquí
});
 
module.exports = router;
 
/*
> [!IMPORTANT]
> Las rutas `/ordenados` y `/estadisticas` deben ir ANTES de
> `router.put("/:id")` en el código si decides moverlas de posición —
> igual que pasó con `/seleccion/:nombre` la semana pasada, Express
> puede confundir "ordenados" con un :id. En el orden en que están
> arriba ya está resuelto, pero vale la pena que lo menciones en
> clase como recordatorio.
*/
module.exports = router;