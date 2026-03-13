# 🐘 Sistema de Gestión de Clientes (CRUD) - Node + PostgreSQL

Este proyecto es una aplicación Full Stack que permite gestionar un registro de clientes mediante operaciones CRUD (Create, Read, Update, Delete). El enfoque principal es la seguridad mediante consultas parametrizadas y la gestión eficiente de una base de datos relacional.

## 🚀 Funcionalidades
* **Listado en tiempo real:** Visualización de clientes registrados directamente desde PostgreSQL.
* **Registro Seguro (POST):** Creación de nuevos clientes con validación de edad y control de duplicados (RUT).
* **Edición Dinámica (PUT):** Modificación del nombre de un cliente existente utilizando su RUT como identificador único.
* **Eliminación (DELETE):** Borrado de registros con confirmación previa de seguridad.

---

## 🛠️ Aspectos Técnicos Destacados

### 1. Consultas Parametrizadas
Para prevenir ataques de **Inyección SQL**, todas las interacciones con la base de datos utilizan parámetros ($1, $2, etc.). Esto asegura que los datos ingresados por el usuario sean tratados como texto y no como comandos ejecutables.

### 2. Manejo de Errores y Estados HTTP
Se implementó un sistema de respuestas basado en estándares de la industria:
* `201 Created`: Confirmación de nuevo registro.
* `400 Bad Request`: Cuando los datos (como la edad) no son válidos.
* `404 Not Found`: Cuando se intenta editar o borrar un RUT que no existe.
* `409 Conflict`: Activado específicamente cuando se intenta registrar un RUT ya existente (Error Code `23505` de Postgres).

### 3. Frontend Modular
La interfaz utiliza un diseño de tarjetas independientes para cada operación, reduciendo la carga cognitiva y facilitando la navegación del usuario.

---

## 📂 Estructura del Proyecto
* `server.js`: Servidor Express y lógica de conexión mediante `pg.Pool`.
* `public/index.html`: Interfaz de usuario con Vanilla JavaScript y CSS moderno.
* `queries.sql`: Script para la creación de la tabla `clientes` y carga de datos iniciales.
* `package.json`: Definición de dependencias y scripts del proyecto.

---

## ⚙️ Instalación y Uso
1.  Clonar o descomprimir el proyecto.
2.  Ejecutar `npm install` para descargar las dependencias.
3.  Configurar las credenciales de PostgreSQL en el archivo `server.js`.
4.  Ejecutar el script `queries.sql` en su base de datos.
5.  Iniciar el servidor con `node server.js`.

---

## 👩🏻‍💻 Autora
Jenoveva Quijada

---
*"Desarrollado con enfoque en código limpio y seguridad de datos."*
