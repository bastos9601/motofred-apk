# Configuración de MotoFred

## Requisitos Previos

1. Node.js instalado
2. Expo CLI instalado
3. Cuenta en Supabase (https://supabase.com)

## Pasos de Configuración

### 1. Crear Proyecto en Supabase

1. Ve a https://supabase.com y crea una cuenta
2. Crea un nuevo proyecto
3. Anota tu URL de Supabase y la clave anónima

### 2. Crear Tablas en Supabase

Ejecuta cada una de las siguientes consultas SQL **por separado** en el editor SQL de Supabase:

**Tabla 1: Mototaxis**
```sql
CREATE TABLE mototaxis (
  id BIGSERIAL PRIMARY KEY,
  placa VARCHAR(20) UNIQUE NOT NULL,
  modelo VARCHAR(100) NOT NULL,
  estado VARCHAR(20) DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Tabla 2: Conductores**
```sql
CREATE TABLE conductores (
  id BIGSERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  mototaxi_id BIGINT REFERENCES mototaxis(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Tabla 3: Pagos**
```sql
CREATE TABLE pagos (
  id BIGSERIAL PRIMARY KEY,
  conductor_id BIGINT NOT NULL REFERENCES conductores(id) ON DELETE CASCADE,
  monto DECIMAL(10, 2) NOT NULL,
  fecha DATE NOT NULL,
  estado VARCHAR(20) DEFAULT 'pendiente',
  created_at TIMESTAMP DEFAULT NOW()
);
```

**Índices (para mejor rendimiento)**
```sql
CREATE INDEX idx_pagos_conductor ON pagos(conductor_id);
CREATE INDEX idx_pagos_fecha ON pagos(fecha);
CREATE INDEX idx_pagos_estado ON pagos(estado);
CREATE INDEX idx_conductores_mototaxi ON conductores(mototaxi_id);
```

### 3. Configurar Autenticación en Supabase

1. Ve a Authentication > Providers
2. Habilita Email/Password
3. Configura las opciones según necesites

### 4. Actualizar Credenciales en la App

Abre el archivo `servicios/supabase.js` y reemplaza:

```javascript
const URL_SUPABASE = 'https://tu-proyecto.supabase.co';
const CLAVE_ANON = 'tu-clave-anonima';
```

Con tus credenciales reales de Supabase.

### 5. Instalar Dependencias

```bash
npm install
```

### 6. Ejecutar la Aplicación

```bash
npm start
```

Luego escanea el código QR con Expo Go en tu dispositivo móvil.

## Estructura del Proyecto

```
motofred/
├── componentes/
│   ├── Boton.js
│   ├── EntradaTexto.js
│   ├── Tarjeta.js
│   ├── Cargando.js
│   ├── Alerta.js
│   └── pantallas/
│       ├── InicioSesion.js
│       ├── Pagos.js
│       ├── ModalRegistroPago.js
│       ├── Conductores.js
│       ├── ModalRegistroConductor.js
│       ├── Mototaxis.js
│       ├── ModalRegistroMototaxi.js
│       ├── Reportes.js
│       └── Perfil.js
├── servicios/
│   ├── supabase.js
│   ├── autenticacion.js
│   ├── mototaxis.js
│   ├── conductores.js
│   └── pagos.js
├── hooks/
│   ├── usePagos.js
│   ├── useConductores.js
│   └── useMototaxis.js
├── utils/
│   ├── validaciones.js
│   └── formato.js
└── App.js
```

## Funcionalidades

### Autenticación
- Inicio de sesión con correo y contraseña
- Cierre de sesión
- Gestión de sesión automática

### Mototaxis
- Registrar nuevos mototaxis
- Editar información
- Eliminar mototaxis
- Ver lista completa

### Conductores
- Registrar conductores
- Asignar mototaxi
- Editar información
- Eliminar conductores

### Pagos (Feria)
- Registrar pagos diarios
- Marcar como pagado
- Eliminar pagos
- Ver pagos del día

### Reportes
- Ver deudores
- Reportes por día
- Reportes por semana
- Reportes por mes
- Totales y resúmenes

### Perfil
- Ver información del usuario
- Cerrar sesión

## Colores de la Aplicación

- Verde (#10b981): Pagado, acciones positivas
- Rojo (#ef4444): Pendiente, acciones negativas
- Gris (#6b7280): Texto secundario
- Blanco (#fff): Fondo de tarjetas

## Notas Importantes

1. La aplicación requiere conexión a internet
2. Los datos se almacenan en Supabase
3. Asegúrate de configurar correctamente las credenciales
4. Realiza copias de seguridad de tus datos regularmente

## Soporte

Para problemas o preguntas, revisa la documentación de Supabase:
https://supabase.com/docs
