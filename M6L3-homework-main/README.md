# 🟨🟥 TarjetasAPI — Registro de Tarjetas del Partido
 
Esta noche agregas un recurso nuevo a tu proyecto GoalAPI:
`tarjetas`. Vas a construir el CRUD completo tú solo, usando
`routes/goles.js` de esta semana como tu propia referencia.
 
---
 
## 🛠️ Paso 1 — Agrega los archivos nuevos
 
Descarga `routes/tarjetas.js` y `data/tarjetasData.js` de este
challenge y colócalos en las mismas carpetas de tu proyecto GoalAPI
(`routes/` y `data/`).
 
---
 
## 🔌 Paso 2 — Engancha el router nuevo
 
Abre `server.js` y agrega estas dos líneas (sigue el mismo patrón que
ya existe para `goles`):
 
```js
// Importamos el router de tarjetas
const tarjetasRouter = require("./routes/tarjetas");
 
// Todo lo que llegue a /tarjetas se lo mandamos al router de tarjetas
app.use("/tarjetas", tarjetasRouter);
```
 
> [!TIP]
> No borres las líneas de `goles` — las dos APIs conviven en el mismo
> servidor. GoalAPI ahora maneja dos recursos: goles y tarjetas.
 
---
 
## 📋 Paso 3 — El contrato (tickets obligatorios)
 
Todo lo que tienes que completar está en `routes/tarjetas.js`.
 
| Ticket | Método | Ruta | Qué debe hacer |
| :--- | :--- | :--- | :--- |
| **1** | `POST` | `/tarjetas` | Registrar una tarjeta nueva |
| **2** | `GET` | `/tarjetas` | Devolver todas las tarjetas registradas |
| **3** | `GET` | `/tarjetas/:id` | Devolver una tarjeta por su id |
| **4** | `PUT` | `/tarjetas/:id` | Corregir una tarjeta (ej: de amarilla pasó a roja por doble amonestación) |
| **5** | `DELETE` | `/tarjetas/:id` | Anular una tarjeta mal registrada |
 
**Bonus:** si terminas antes, agrega `GET /tarjetas/tipo/:tipo` — debe
devolver solo las tarjetas de ese tipo (`amarilla` o `roja`). Usa
`filter`, igual que en el bonus de la Misión 22.
 
---
 
## 🧪 Paso 4 — Prueba tus rutas
 
Abre `test.http`, agrega tus propias peticiones para `/tarjetas`
siguiendo el mismo formato que ya usaste para `/goles`, y verifica
cada ticket con **Send Request**.
 
---
 
## 📁 Estructura final esperada
 
```text
goalapi/
├── server.js               # Ahora conecta goles Y tarjetas
├── routes/
│   ├── goles.js
│   └── tarjetas.js         # Tu CRUD nuevo, completo ✏️
├── data/
│   ├── registros.js
│   └── tarjetasData.js     # Datos iniciales de tarjetas
├── test.http
└── package.json
```
 
> [!IMPORTANT]
> No hay comentarios de TODO en `tarjetas.js` esta vez — solo la
> estructura de las rutas y las pistas mínimas. El objetivo es que
> repliques el patrón de `goles.js` de memoria.
 