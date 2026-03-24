# Checklist de Configuración - MotoFred

## Paso 1: Crear Proyecto en Supabase
- [ ] Ve a https://supabase.com
- [ ] Crea una cuenta
- [ ] Crea un nuevo proyecto
- [ ] Espera a que se cree (2-3 minutos)

## Paso 2: Obtener Credenciales
- [ ] Ve a Settings > API
- [ ] Copia Project URL (ej: https://xxxxx.supabase.co)
- [ ] Copia anon public key
- [ ] Guarda ambos valores

## Paso 3: Crear Tablas en Supabase
- [ ] Ve a SQL Editor
- [ ] Haz clic en New Query
- [ ] Abre el archivo `SETUP_SUPABASE.sql`
- [ ] Copia TODO el contenido
- [ ] Pégalo en Supabase SQL Editor
- [ ] Haz clic en Run (botón azul)
- [ ] Verifica que no haya errores

## Paso 4: Configurar Credenciales en la App
- [ ] Abre `servicios/supabase.js`
- [ ] Reemplaza `URL_SUPABASE` con tu URL
- [ ] Reemplaza `CLAVE_ANON` con tu clave
- [ ] Guarda el archivo

## Paso 5: Habilitar Autenticación
- [ ] Ve a Authentication > Providers
- [ ] Verifica que Email esté habilitado
- [ ] Ve a Authentication > Policies
- [ ] Verifica la configuración

## Paso 6: Instalar Dependencias
- [ ] Abre terminal en la carpeta `motofred`
- [ ] Ejecuta: `npm install`
- [ ] Espera a que termine

## Paso 7: Ejecutar la Aplicación
- [ ] En terminal, ejecuta: `npm start`
- [ ] Escanea el código QR con Expo Go
- [ ] Espera a que cargue la app

## Paso 8: Probar la App
- [ ] Crea una cuenta con tu correo
- [ ] Inicia sesión
- [ ] Ve a Mototaxis y agrega uno
- [ ] Ve a Conductores y agrega uno
- [ ] Ve a Pagos y registra un pago
- [ ] Ve a Reportes y verifica los datos

## Paso 9 (Opcional): Agregar Datos de Prueba
- [ ] Ve a SQL Editor en Supabase
- [ ] Haz clic en New Query
- [ ] Abre `DATOS_PRUEBA.sql`
- [ ] Copia TODO el contenido
- [ ] Pégalo en Supabase
- [ ] Haz clic en Run

## Solución de Problemas

### Si ves error en SQL:
- [ ] Verifica que copiaste TODO el contenido de `SETUP_SUPABASE.sql`
- [ ] Asegúrate de que no hay comentarios (líneas con `--`)
- [ ] Intenta ejecutar en el SQL Editor de Supabase

### Si ves error "Cannot find module":
- [ ] Ejecuta: `npm install @supabase/supabase-js`

### Si ves error "Invalid API key":
- [ ] Verifica que copiaste correctamente en `servicios/supabase.js`
- [ ] Asegúrate de que no hay espacios extras

### Si la app no carga:
- [ ] Verifica que tienes conexión a internet
- [ ] Verifica que tu URL de Supabase es correcta
- [ ] Intenta cerrar y abrir Expo Go nuevamente

## ¡Completado!

Si marcaste todos los pasos, ¡tu app está lista para usar!

Próximos pasos:
- Agrega tus mototaxis
- Agrega tus conductores
- Comienza a registrar pagos
- Consulta los reportes

¡Éxito con MotoFred! 🚀
