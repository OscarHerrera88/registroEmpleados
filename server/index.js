const express = require("express");
const cors = require("cors");
const db = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

// Obtener todos los empleados
app.get("/empleados", (req, res) => {  
  const sql = "SELECT * FROM empleados";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error al obtener empleados:", err);
      return res.status(500).json({ error: "Error al obtener los empleados" });
    }
    res.json(results);
  });
});

// Registrar nuevo empleado
app.post("/empleados", (req, res) => {
  const { nombre, edad, pais, cargo, anios } = req.body;

  const sql = "INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [nombre, edad, pais, cargo, anios], (err, result) => {
    if (err) {
      console.error("Error al insertar empleado:", err);
      return res.status(500).json({ error: "Error al guardar el empleado" });
    }
    res.json({
      message: "Empleado guardado correctamente",
      id: result.insertId,
      nombre,
      edad,
      pais,
      cargo,
      anios
    });
  });
});

// Actualizar empleado existente
app.put("/empleados/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, edad, pais, cargo, anios } = req.body;

  const sql =
    "UPDATE empleados SET nombre = ?, edad = ?, pais = ?, cargo = ?, anios = ? WHERE id = ?";

  db.query(sql, [nombre, edad, pais, cargo, anios, id], (err, result) => {
    if (err) {
      console.error("Error al actualizar empleado:", err);
      return res.status(500).json({ error: "Error al actualizar el empleado" });
    }
    res.json({ message: "Empleado actualizado correctamente" });
  });
});

//  Eliminar empleado existente
app.delete("/empleados/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM empleados WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error al eliminar empleado:", err);
      return res.status(500).json({ error: "Error al eliminar el empleado" });
    }
    res.json({ message: "Empleado eliminado correctamente" });
  });
});

// Iniciar servidor
app.listen(3001, () => {
  console.log("Servidor del backend corriendo correctamente en el puerto 3001");
});
