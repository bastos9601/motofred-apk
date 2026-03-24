-- Este archivo contiene el esquema original de la base de datos
-- Las tablas ya existen, usa MIGRACION_FOTOS.sql para agregar nuevos campos

-- CREATE TABLE mototaxis (
--   id BIGSERIAL PRIMARY KEY,
--   placa VARCHAR(20) UNIQUE NOT NULL,
--   modelo VARCHAR(100) NOT NULL,
--   estado VARCHAR(20) DEFAULT 'activo',
--   foto_url TEXT,
--   foto_public_id VARCHAR(255),
--   created_at TIMESTAMP DEFAULT NOW()
-- );

-- CREATE TABLE conductores (
--   id BIGSERIAL PRIMARY KEY,
--   nombre VARCHAR(100) NOT NULL,
--   dni VARCHAR(20) UNIQUE,
--   telefono VARCHAR(20) NOT NULL,
--   mototaxi_id BIGINT REFERENCES mototaxis(id) ON DELETE SET NULL,
--   foto_url TEXT,
--   foto_public_id VARCHAR(255),
--   created_at TIMESTAMP DEFAULT NOW()
-- );

-- CREATE TABLE pagos (
--   id BIGSERIAL PRIMARY KEY,
--   conductor_id BIGINT NOT NULL REFERENCES conductores(id) ON DELETE CASCADE,
--   monto DECIMAL(10, 2) NOT NULL,
--   fecha DATE NOT NULL,
--   estado VARCHAR(20) DEFAULT 'pendiente',
--   created_at TIMESTAMP DEFAULT NOW()
-- );

-- CREATE INDEX idx_pagos_conductor ON pagos(conductor_id);
-- CREATE INDEX idx_pagos_fecha ON pagos(fecha);
-- CREATE INDEX idx_pagos_estado ON pagos(estado);
-- CREATE INDEX idx_conductores_mototaxi ON conductores(mototaxi_id);
