const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'db-demo-01', 
    password: 'm0ch1', 
    port: 5432,
});

// 1. GET
app.get('/clientes', async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM clientes_01 ORDER BY nombre ASC');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener clientes" });
    }
});

// 2. POST
app.post('/clientes', async (req, res) => {
    const { rut, nombre, edad } = req.body;

    if (isNaN(edad) || edad === "") {
        return res.status(400).json({ error: "La edad debe ser un número válido." });
    }

    try {
        const text = 'INSERT INTO clientes_01(rut, nombre, edad) VALUES($1, $2, $3) RETURNING *';
        const values = [rut, nombre, edad];
        const result = await pool.query(text, values);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        if (error.code === '23505') { 
            res.status(409).json({ error: "Conflicto: El RUT ya está registrado." });
        } else {
            res.status(500).json({ error: "Error al crear el cliente." });
        }
    }
});

// 3. PUT
app.put('/clientes/:rut', async (req, res) => {
    const { rut } = req.params;
    const { nombre } = req.body;

    try {
        const text = 'UPDATE clientes_01 SET nombre = $1 WHERE rut = $2 RETURNING *';
        const values = [nombre, rut];
        const result = await pool.query(text, values);

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Cliente no encontrado." });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar el cliente." });
    }
});

// 4. DELETE
app.delete('/clientes/:rut', async (req, res) => {
    const { rut } = req.params;

    try {
        const text = 'DELETE FROM clientes_01 WHERE rut = $1 RETURNING *';
        const result = await pool.query(text, [rut]);
        if (result.rowCount === 0) {
            return res.status(404).json({ error: "El RUT ingresado no existe." });
        }
        res.status(200).json({ message: "Cliente eliminado con éxito." });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar el cliente." });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 CRUD de Clientes activo en http://localhost:${PORT}`);
});