-- Agregar campos de foto a la tabla mototaxis
ALTER TABLE mototaxis
ADD COLUMN IF NOT EXISTS foto_url TEXT,
ADD COLUMN IF NOT EXISTS foto_public_id VARCHAR(255);

-- Agregar campos de foto a la tabla conductores (si no existen)
ALTER TABLE conductores
ADD COLUMN IF NOT EXISTS foto_url TEXT,
ADD COLUMN IF NOT EXISTS foto_public_id VARCHAR(255);

-- Agregar campo DNI a la tabla conductores (si no existe)
ALTER TABLE conductores
ADD COLUMN IF NOT EXISTS dni VARCHAR(20) UNIQUE;

-- Agregar campo hora a la tabla pagos (si no existe)
ALTER TABLE pagos
ADD COLUMN IF NOT EXISTS hora TIME;
