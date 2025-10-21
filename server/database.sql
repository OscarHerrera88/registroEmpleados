-- Script para crear la base de datos y tabla de empleados
CREATE DATABASE IF NOT EXISTS crud_empleados;

USE crud_empleados;

CREATE TABLE IF NOT EXISTS empleados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    edad INT NOT NULL,
    pais VARCHAR(50) NOT NULL,
    cargo VARCHAR(100) NOT NULL,
    anios INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar algunos datos de ejemplo (opcional)
INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES
('Juan Pérez', 30, 'México', 'Desarrollador', 5),
('María García', 28, 'España', 'Diseñadora', 3),
('Carlos López', 35, 'Colombia', 'Gerente', 8);

