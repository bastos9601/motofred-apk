# Checklist - Integración de Tema Oscuro

## Estado de Integración del Hook `useTema`

### Componentes Principales

- [x] `Encabezado.js` - ✅ Completado
- [x] `GraficoBarras.js` - ✅ Completado
- [ ] `Tarjeta.js` - ⏳ Pendiente
- [ ] `Boton.js` - ⏳ Pendiente
- [ ] `EntradaTexto.js` - ⏳ Pendiente
- [ ] `Cargando.js` - ⏳ Pendiente
- [ ] `Alerta.js` - ⏳ Pendiente
- [ ] `SelectorDeslizable.js` - ⏳ Pendiente
- [ ] `PantallaCarga.js` - ⏳ Pendiente (opcional, es splash)

### Pantallas

- [x] `Reportes.js` - ✅ Completado
- [ ] `Conductores.js` - ⏳ Pendiente
- [ ] `Mototaxis.js` - ⏳ Pendiente
- [ ] `Pagos.js` - ⏳ Pendiente
- [ ] `Perfil.js` - ⏳ Pendiente
- [ ] `InicioSesion.js` - ⏳ Pendiente
- [ ] `ModalRegistroConductor.js` - ⏳ Pendiente
- [ ] `ModalRegistroMototaxi.js` - ⏳ Pendiente
- [ ] `ModalRegistroPago.js` - ⏳ Pendiente

### Hooks

- [x] `useTema.js` - ✅ Creado
- [x] `useConductores.js` - ✅ Existente
- [x] `useMototaxis.js` - ✅ Existente
- [x] `usePagos.js` - ✅ Existente

### Servicios

- [x] `supabase.js` - ✅ Existente
- [x] `comunicacion.js` - ✅ Existente
- [x] `exportar.js` - ✅ Existente
- [x] `pagos.js` - ✅ Existente

---

## Pasos para Integrar Tema Oscuro en un Componente

### 1. Importar el Hook
```javascript
import { useTema } from '../../hooks/useTema';
```

### 2. Usar el Hook en el Componente
```javascript
const { colores } = useTema();
```

### 3. Aplicar Colores Dinámicos
```javascript
<View style={[estilos.contenedor, { backgroundColor: colores.fondo }]}>
  <Text style={[estilos.texto, { color: colores.texto }]}>
    Contenido
  </Text>
</View>
```

### 4. Actualizar Estilos Estáticos
Mantener los estilos que no dependen del tema en `StyleSheet.create()`:
```javascript
const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
  },
  texto: {
    fontSize: 16,
    fontWeight: '600',
  },
});
```

---

## Paleta de Colores Disponibles

```javascript
const colores = {
  // Fondos
  fondo: '#f8f9fa' (claro) | '#0f172a' (oscuro),
  fondoSecundario: '#fff' (claro) | '#1e293b' (oscuro),
  
  // Textos
  texto: '#1f2937' (claro) | '#f1f5f9' (oscuro),
  textoSecundario: '#6b7280' (claro) | '#cbd5e1' (oscuro),
  
  // Bordes
  borde: '#e5e7eb' (claro) | '#334155' (oscuro),
  
  // Tarjetas
  tarjeta: '#fff' (claro) | '#1e293b' (oscuro),
  
  // Colores de Acción
  primario: '#10b981' (siempre verde),
  secundario: '#ef4444' (siempre rojo),
};
```

---

## Ejemplo Completo

```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '../../hooks/useTema';

export const MiComponente = () => {
  const { colores } = useTema();

  return (
    <View style={[estilos.contenedor, { backgroundColor: colores.fondo }]}>
      <Text style={[estilos.titulo, { color: colores.texto }]}>
        Título
      </Text>
      <Text style={[estilos.descripcion, { color: colores.textoSecundario }]}>
        Descripción
      </Text>
      <View style={[estilos.tarjeta, { backgroundColor: colores.fondoSecundario, borderColor: colores.borde }]}>
        <Text style={[estilos.contenido, { color: colores.texto }]}>
          Contenido de la tarjeta
        </Text>
      </View>
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  descripcion: {
    fontSize: 14,
    marginBottom: 16,
  },
  tarjeta: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  contenido: {
    fontSize: 14,
    fontWeight: '600',
  },
});
```

---

## Notas Importantes

1. **No cambiar colores de acción:** Verde (#10b981) y Rojo (#ef4444) son constantes
2. **Usar colores dinámicos:** Siempre aplicar colores del hook en estilos inline
3. **Mantener estilos estáticos:** Propiedades como `fontSize`, `fontWeight`, `borderRadius` van en `StyleSheet.create()`
4. **Consistencia:** Usar los mismos colores en todos los componentes
5. **Testing:** Probar en ambos temas (claro y oscuro)

---

## Próximas Acciones

1. Integrar tema oscuro en componentes principales
2. Integrar tema oscuro en todas las pantallas
3. Integrar tema oscuro en modales
4. Probar en dispositivo real
5. Optimizar rendimiento si es necesario

---

**Última actualización:** 23 de Marzo de 2026
