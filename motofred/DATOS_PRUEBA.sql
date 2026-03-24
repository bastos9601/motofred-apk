-- Datos de prueba para MotoFred

-- Insertar mototaxis de prueba
INSERT INTO mototaxis (placa, modelo, estado) VALUES
('ABC-123', 'Bajaj Pulsar 200', 'activo'),
('DEF-456', 'Honda CB 125', 'activo'),
('GHI-789', 'Yamaha YZF-R15', 'activo'),
('JKL-012', 'Suzuki GSX-R150', 'inactivo'),
('MNO-345', 'Bajaj Discover 110', 'activo');

-- Insertar conductores de prueba
INSERT INTO conductores (nombre, telefono, mototaxi_id) VALUES
('Juan Pérez', '3001234567', 1),
('Carlos García', '3012345678', 2),
('Miguel López', '3023456789', 3),
('Fernando Rodríguez', '3034567890', 1),
('Luis Martínez', '3045678901', 2);

-- Insertar pagos de prueba (últimos 7 días)
INSERT INTO pagos (conductor_id, monto, fecha, estado) VALUES
-- Hoy
(1, 50000, CURRENT_DATE, 'pagado'),
(2, 45000, CURRENT_DATE, 'pagado'),
(3, 55000, CURRENT_DATE, 'pendiente'),

-- Ayer
(1, 50000, CURRENT_DATE - INTERVAL '1 day', 'pagado'),
(4, 48000, CURRENT_DATE - INTERVAL '1 day', 'pagado'),
(5, 52000, CURRENT_DATE - INTERVAL '1 day', 'pendiente'),

-- Hace 2 días
(2, 45000, CURRENT_DATE - INTERVAL '2 days', 'pagado'),
(3, 55000, CURRENT_DATE - INTERVAL '2 days', 'pagado'),
(1, 50000, CURRENT_DATE - INTERVAL '2 days', 'pagado'),

-- Hace 3 días
(4, 48000, CURRENT_DATE - INTERVAL '3 days', 'pagado'),
(5, 52000, CURRENT_DATE - INTERVAL '3 days', 'pagado'),
(2, 45000, CURRENT_DATE - INTERVAL '3 days', 'pagado'),

-- Hace 4 días
(1, 50000, CURRENT_DATE - INTERVAL '4 days', 'pagado'),
(3, 55000, CURRENT_DATE - INTERVAL '4 days', 'pagado'),
(4, 48000, CURRENT_DATE - INTERVAL '4 days', 'pendiente'),

-- Hace 5 días
(5, 52000, CURRENT_DATE - INTERVAL '5 days', 'pagado'),
(2, 45000, CURRENT_DATE - INTERVAL '5 days', 'pagado'),
(1, 50000, CURRENT_DATE - INTERVAL '5 days', 'pagado'),

-- Hace 6 días
(3, 55000, CURRENT_DATE - INTERVAL '6 days', 'pagado'),
(4, 48000, CURRENT_DATE - INTERVAL '6 days', 'pagado'),
(5, 52000, CURRENT_DATE - INTERVAL '6 days', 'pagado');
