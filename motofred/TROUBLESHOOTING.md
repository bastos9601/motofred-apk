# Solución de Problemas - MotoFred

## Errores SQL en Supabase

### Error: "syntax error at or near 'Tabla'"
**Causa**: Comentarios en el SQL o formato incorrecto

**Solución**:
1. Abre `SETUP_SUPABASE.sql`
2. Copia TODO el contenido (sin comentarios)
3. Pégalo en Supabase SQL Editor
4. Haz clic en Run

### Error: "relation does not exist"
**Causa**: Las tablas no se crearon correctamente

**Solución**:
1. Ve a SQL Editor en Supabase
2. Ejecuta nuevamente `SETUP_SUPABASE.sql`
3. Verifica que no haya errores

### Error: "permission denied"
**Causa**: Problemas de permisos en Supabase

**Solución**:
1. Ve a Authentication > Policies
2. Verifica que las políticas estén configuradas
3. Contacta a Supabase si persiste

---

## Errores de Instalación

### Error: "Cannot find module '@supabase/supabase-js'"
**Causa**: Dependencia no instalada

**Solución**:
```bash
npm install @supabase/supabase-js
```

### Error: "npm: command not found"
**Causa**: Node.js no está instalado

**Solución**:
1. Descarga Node.js desde https://nodejs.org
2. Instala la versión LTS
3. Reinicia tu terminal
4. Intenta nuevamente

### Error: "EACCES: permission denied"
**Causa**: Problemas de permisos

**Solución**:
```bash
sudo npm install
```

---

## Errores de Credenciales

### Error: "Invalid API key"
**Causa**: Clave anónima incorrecta

**Solución**:
1. Abre `servicios/supabase.js`
2. Ve a Supabase > Settings > API
3. Copia la clave anónima correcta
4. Reemplaza en el archivo
5. Guarda

### Error: "Invalid URL"
**Causa**: URL de Supabase incorrecta

**Solución**:
1. Abre `servicios/supabase.js`
2. Ve a Supabase > Settings > API
3. Copia la URL correcta (ej: https://xxxxx.supabase.co)
4. Reemplaza en el archivo
5. Guarda

---

## Errores de Conexión

### Error: "Connection refused"
**Causa**: No hay conexión a internet o Supabase está caído

**Solución**:
1. Verifica tu conexión a internet
2. Intenta acceder a https://supabase.com
3. Si Supabase está caído, espera a que se recupere
4. Reinicia la app

### Error: "Network timeout"
**Causa**: Conexión lenta o Supabase lento

**Solución**:
1. Verifica tu conexión a internet
2. Intenta nuevamente
3. Si persiste, contacta a Supabase

---

## Errores de Autenticación

### Error: "Invalid email or password"
**Causa**: Credenciales incorrectas

**Solución**:
1. Verifica que escribiste correctamente el correo
2. Verifica que escribiste correctamente la contraseña
3. Si olvidaste la contraseña, usa "Recuperar contraseña"

### Error: "Email not confirmed"
**Causa**: Necesitas confirmar tu correo

**Solución**:
1. Revisa tu correo (incluye spam)
2. Haz clic en el enlace de confirmación
3. Intenta iniciar sesión nuevamente

### Error: "User already exists"
**Causa**: Ya existe una cuenta con ese correo

**Solución**:
1. Usa otro correo
2. O inicia sesión con el correo existente

---

## Errores de la App

### La app no carga
**Causa**: Problema con Expo Go o la app

**Solución**:
1. Cierra Expo Go completamente
2. Abre nuevamente
3. Escanea el código QR nuevamente
4. Si persiste, reinicia tu teléfono

### La app se congela
**Causa**: Problema de rendimiento o conexión

**Solución**:
1. Cierra la app
2. Abre nuevamente
3. Verifica tu conexión a internet
4. Si persiste, reinicia tu teléfono

### No puedo ver mis datos
**Causa**: Los datos no se sincronizaron

**Solución**:
1. Verifica que tus credenciales en `servicios/supabase.js` sean correctas
2. Verifica que las tablas se crearon en Supabase
3. Intenta cerrar y abrir la app
4. Si persiste, verifica en Supabase que los datos estén ahí

---

## Errores de Desarrollo

### Error: "Module not found"
**Causa**: Archivo o módulo no existe

**Solución**:
1. Verifica que el archivo existe
2. Verifica que la ruta es correcta
3. Verifica que no hay errores de tipeo

### Error: "Unexpected token"
**Causa**: Error de sintaxis en el código

**Solución**:
1. Abre el archivo indicado
2. Busca la línea del error
3. Verifica que la sintaxis sea correcta
4. Guarda el archivo

---

## Contacto y Soporte

Si el problema persiste:

1. **Supabase**: https://supabase.com/docs
2. **React Native**: https://reactnative.dev/docs
3. **Expo**: https://docs.expo.dev
4. **Stack Overflow**: Busca tu error específico

## Checklist de Verificación

Antes de reportar un problema, verifica:

- [ ] Tienes conexión a internet
- [ ] Tu proyecto en Supabase está activo
- [ ] Las tablas se crearon correctamente
- [ ] Tus credenciales en `servicios/supabase.js` son correctas
- [ ] Ejecutaste `npm install`
- [ ] Ejecutaste `npm start`
- [ ] Estás usando Expo Go en tu teléfono
- [ ] Escaneaste el código QR correctamente

¡Éxito! 🚀
