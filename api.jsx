const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(express.json()); // Parsea JSON en el cuerpo de las solicitudes
app.use(cors()); // Permite solicitudes desde otros orígenes

// Datos en memoria (simula una base de datos simple)
let posts = [
  { id: 1, nombre: "Tutorial de React", tipo: "post" },
  { id: 2, nombre: "Propuesta Temporal de TC39", tipo: "post" },
  { id: 3, nombre: "Nuevo Post", tipo: "post" },
];
let nextId = 4;

// GET /api/posts → listar todos
app.get("/api/posts", (req, res) => {
  res.json(posts);
});

// POST /api/posts → crear nuevo
app.post("/api/posts", (req, res) => {
  const { nombre, tipo } = req.body;
  if (!nombre || !tipo) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }
  const nuevo = { id: nextId++, nombre, tipo };
  posts.push(nuevo);
  res.status(201).json(nuevo); // 201 = Created
});

// PUT /api/posts/:id → actualizar un post existente
// El :id en la ruta indica que es un parámetro dinámico que se obtiene de req.params
app.put("/api/posts/:id", (req, res) => {
  // 1. Convertir el ID de string a número
  const id = parseInt(req.params.id);

  // 2. Buscar el índice  del post en el array
  const postIndex = posts.findIndex((p) => p.id === id);

  // 3. Manejo de error: si no se encuentra el post
  if (postIndex === -1) {
    // 404 Not Found
    return res.status(404).json({ error: `Post con ID ${id} no encontrado.` });
  }

  // 4. Obtener los nuevos datos del cuerpo de la solicitud
  const { nombre, tipo } = req.body;

  // 5. Validación de los datos
  if (!nombre || !tipo) {
    // 400 Bad Request
    return res.status(400).json({
      error:
        "Faltan campos 'nombre' y 'tipo' obligatorios para la actualización.",
    });
  }

  // 6. Actualizar el post
  posts[postIndex] = {
    id: id,
    nombre: nombre,
    tipo: tipo,
  };

  // 7. Enviar la respuesta con el post actualizado
  res.json(posts[postIndex]);
});

// DELETE /api/posts/:id → eliminar un post
app.delete("/api/posts/:id", (req, res) => {
  // 1. Convertir el ID de string a número
  const id = parseInt(req.params.id);

  // 2. Buscar el índice del post en el array
  const postIndex = posts.findIndex((p) => p.id === id);

  // 3. Manejo de error: si no se encuentra el post
  if (postIndex === -1) {
    // 404 Not Found
    return res.status(404).json({ error: `Post con ID ${id} no encontrado.` });
  }

  const [deletedPost] = posts.splice(postIndex, 1);

  res.json(deletedPost);
});

// Iniciar servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
