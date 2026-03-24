# Guía de Configuración Paso a Paso - MotoFred

## Paso 1: Crear Proyecto en Supabase

1. Ve a https://supabase.com
2. Haz clic en "Sign Up" y crea una cuenta
3. Crea un nuevo proyecto:
   - Nombre: `motofred` (o el que prefieras)
   - Contraseña: Guárdala en un lugar seguro
   - Región: Elige la más cercana a ti
4. Espera a que se cree el proyecto (2-3 minutos)

## Paso 2: Obtener Credenciales

1. Una vez creado el proyecto, ve a **Settings > API**
2. Copia estos valores:
   - **Project URL**: Algo como `https://xxxxx.supabase.co`
   - **anon public**: Tu clave anónima
3. Guarda estos valores, los necesitarás en el Paso 4

## Paso 3: Crear Tablas en Supabase

1. En Supabase, ve a **SQL Editor** (lado izquierdo)
2. Haz clic en **New Query**
3. Copia y pega el contenido del archivo `SETUP_SUPABASE.sql`
4. Haz clic en **Run** (botón azul)
5. Deberías ver un mensaje de éxito

**Nota**: Si ves un error, asegúrate de:
- Haber copiado TODO el contenido del archivo
- No haber dejado comentarios (líneas con `--`)
- Ejecutar en el SQL Editor de Supabase

## Paso 4: Configurar Credenciales en la App

1. Abre el archivo `servicios/supabase.js`
2. Reemplaza estas líneas:
   ```javascript
   const URL_SUPABASE = 'https://tu-proyecto.supabase.co';
   const CLAVE_ANON = 'tu-clave-anonima';
   ```
   Con tus valores reales del Paso 2

3. Guarda el archivo

## Paso 5: Habilitar Autenticación

1. En Supabase, ve a **Authentication > Providers**
2. Busca **Email** y asegúrate de que esté habilitado
3. Ve a **Authentication > Policies** y verifica que todo esté configurado

## Paso 6: Instalar Dependencias

Abre una terminal en la carpeta `motofred` y ejecuta:

```bash
npm install
```

## Paso 7: Ejecutar la Aplicación

En la terminal, ejecuta:

```bash
npm start
```

Deberías ver un código QR. Escanéalo con:
- **Expo Go** (en tu teléfono Android o iOS)
- O usa un emulador

## Paso 8: Probar la App

1. Crea una cuenta con tu correo
2. Verifica el correo en Supabase (si es necesario)
3. Inicia sesión
4. ¡Comienza a usar MotoFred!

## Datos de Prueba (Opcional)

Si quieres agregar datos de prueba:

1. En Supabase, ve a **SQL Editor > New Query**
2. Copia el contenido de `DATOS_PRUEBA.sql`
3. Haz clic en **Run**

Esto agregará mototaxis, conductores y pagos de ejemplo.

## Solución de Problemas

### Error: "Cannot find module '@supabase/supabase-js'"
- Ejecuta: `npm install @supabase/supabase-js`

### Error: "Invalid API key"
- Verifica que copiaste correctamente la clave anónima en `servicios/supabase.js`

### Error: "Connection refused"
- Verifica que tu URL de Supabase es correcta
- Asegúrate de tener conexión a internet

### Error en SQL: "syntax error at or near..."
- Asegúrate de copiar el contenido de `SETUP_SUPABASE.sql` sin comentarios
- Ejecuta cada tabla por separado si es necesario

## Contacto y Soporte

Para más información:
- Documentación de Supabase: https://supabase.com/docs
- Documentación de React Native: https://reactnative.dev
- Documentación de Expo: https://docs.expo.dev
