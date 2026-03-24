# MotoFred

Aplicación móvil para gestión de pagos diarios de mototaxis (feria).

## Inicio Rápido

**Lee primero**: `GUIA_SETUP.md` para configuración paso a paso.

## Características

- ✅ Autenticación con correo y contraseña
- ✅ Gestión de mototaxis (registrar, editar, eliminar)
- ✅ Gestión de conductores (registrar, asignar mototaxi)
- ✅ Registro de pagos diarios (feria)
- ✅ Marcar pagos como pagados/pendientes
- ✅ Reportes por día, semana y mes
- ✅ Lista de deudores
- ✅ Interfaz moderna y fácil de usar

## Requisitos

- Node.js 16+
- npm o yarn
- Expo CLI
- Cuenta en Supabase (gratuita)
- Teléfono con Expo Go (Android/iOS)

## Instalación

1. Clona o descarga este proyecto
2. Abre una terminal en la carpeta `motofred`
3. Ejecuta: `npm install`
4. Sigue la guía en `GUIA_SETUP.md`

## Estructura del Proyecto

```
motofred/
├── componentes/          # Componentes reutilizables
│   ├── Boton.js
│   ├── EntradaTexto.js
│   ├── Tarjeta.js
│   ├── Cargando.js
│   ├── Alerta.js
│   └── pantallas/        # Pantallas principales
├── servicios/            # Conexión a Supabase
├── hooks/                # Hooks personalizados
├── utils/                # Funciones auxiliares
├── App.js                # Archivo principal
├── GUIA_SETUP.md         # Guía de configuración
├── SETUP_SUPABASE.sql    # SQL para crear tablas
└── DATOS_PRUEBA.sql      # Datos de ejemplo
```

## Configuración

### 1. Supabase

- Crea un proyecto en https://supabase.com
- Obtén tu URL y clave anónima
- Crea las tablas usando `SETUP_SUPABASE.sql`
- Actualiza `servicios/supabase.js` con tus credenciales

### 2. Dependencias

```bash
npm install
```

### 3. Ejecutar

```bash
npm start
```

Escanea el código QR con Expo Go.

## Uso

1. **Crear cuenta**: Usa tu correo y contraseña
2. **Registrar mototaxis**: Agrega tus mototaxis con placa y modelo
3. **Registrar conductores**: Agrega conductores y asígnalos a mototaxis
4. **Registrar pagos**: Registra los pagos diarios (feria)
5. **Ver reportes**: Consulta totales y deudores

## Colores

- 🟢 Verde (#10b981): Pagado, acciones positivas
- 🔴 Rojo (#ef4444): Pendiente, acciones negativas

## Soporte

- Documentación de Supabase: https://supabase.com/docs
- Documentación de React Native: https://reactnative.dev
- Documentación de Expo: https://docs.expo.dev

## Licencia

Proyecto educativo - Libre para usar y modificar.
