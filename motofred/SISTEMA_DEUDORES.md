# Sistema Automático de Deudores y Contador de Días

## Descripción General

Este sistema automáticamente:
1. **Inicia un contador de días** cuando se registra un conductor y se le asigna una mototaxi
2. **Marca como deudor** a los conductores que no registren su pago de feria dentro del período configurado
3. **Actualiza el estado** cuando el conductor realiza un pago

## Cómo Funciona

### 1. Registro de Conductor con Mototaxi

Cuando registras un nuevo conductor y le asignas una mototaxi:
- Se guarda automáticamente la `fecha_asignacion` (fecha actual)
- El contador de días comienza a contar
- El conductor se marca como `es_deudor: false` inicialmente

### 2. Validación Automática de Deudores

El sistema valida automáticamente cada vez que:
- Se carga la pantalla de Conductores
- Se registra un nuevo pago
- Se actualiza un conductor

**Lógica de deuda:**
- Si el conductor **nunca ha pagado** y han pasado X días desde la asignación → **Deudor**
- Si el conductor **tiene pagos** pero han pasado X días desde el último pago → **Deudor**
- Si el conductor **realiza un pago** → **No deudor** (se limpia el contador)

### 3. Registro de Pago

Cuando registras un pago para un conductor:
- El pago se guarda como "pagado"
- El conductor se marca automáticamente como **no deudor**
- El contador de días se reinicia a 0

## Campos en la Base de Datos

Se agregaron 3 campos a la tabla `conductores`:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `fecha_asignacion` | TIMESTAMP | Fecha cuando se asigna la mototaxi |
| `es_deudor` | BOOLEAN | Si el conductor está en deuda |
| `dias_sin_pagar` | INTEGER | Contador de días sin pagar |

## Configuración

### Cambiar el período de deuda

Por defecto, un conductor se marca como deudor después de **1 día** sin pagar.

Para cambiar esto, edita en `motofred/componentes/pantallas/Conductores.js`:

```javascript
// Cambiar el número de días (actualmente 1)
validarDeudores(1); // Cambiar a 2, 3, etc.
```

O en `motofred/hooks/useConductores.js`:

```javascript
// En el useEffect
validarDeudores(1); // Cambiar a 2, 3, etc.
```

## Interfaz de Usuario

### Pantalla de Conductores

- **Alerta de deudores**: Muestra un banner rojo si hay conductores en deuda
- **Contador de deudores**: En el encabezado aparece "X deudores"
- **Tarjeta de deudor**: Los conductores deudores tienen:
  - Fondo rojo claro
  - Badge "⚠️ Deudor"
  - Contador de días sin pagar

### Filtro de Deudores

Toca en la alerta de deudores para ver solo los conductores en deuda.

## Funciones Disponibles

### En `servicios/conductores.js`

```javascript
// Marcar como deudor
marcarComoDeudor(conductor_id)

// Marcar como pagado (no deudor)
marcarComoPagado(conductor_id)

// Obtener todos los deudores
obtenerConductoresDeudores()

// Actualizar contador de días
actualizarDiasSinPagar(conductor_id, dias)
```

### En `servicios/validacionDeudores.js`

```javascript
// Validar y marcar deudores automáticamente
validarYMarcarDeudores(diasParaDeuda = 1)

// Obtener resumen de deudores
obtenerResumenDeudores()
```

### En `hooks/useConductores.js`

```javascript
// Cargar deudores
cargarDeudores()

// Validar y actualizar deudores
validarDeudores(diasParaDeuda = 1)
```

## Flujo de Ejemplo

1. **Lunes 10:00 AM**: Registras a "Juan" y le asignas la mototaxi "ABC-123"
   - `fecha_asignacion` = Lunes 10:00 AM
   - `es_deudor` = false
   - `dias_sin_pagar` = 0

2. **Martes 10:00 AM**: El sistema valida deudores
   - Han pasado 1 día desde la asignación
   - Juan no ha pagado
   - `es_deudor` = true
   - `dias_sin_pagar` = 1
   - Juan aparece en la lista de deudores

3. **Martes 2:00 PM**: Registras un pago de Juan
   - Se crea el registro de pago
   - `es_deudor` = false
   - `dias_sin_pagar` = 0
   - Juan desaparece de la lista de deudores

## Notas Importantes

- El sistema valida automáticamente al cargar la pantalla de Conductores
- Los deudores se actualizan en tiempo real
- Si editas un conductor y le asignas una mototaxi (si no la tenía), se registra la fecha de asignación
- El contador de días se calcula automáticamente basado en la fecha actual

## Troubleshooting

**Problema**: Un conductor no aparece como deudor aunque debería
- Verifica que tenga `fecha_asignacion` registrada
- Verifica que no tenga pagos recientes
- Recarga la pantalla de Conductores

**Problema**: Un conductor sigue siendo deudor después de pagar
- Verifica que el pago se haya registrado correctamente
- Recarga la pantalla de Conductores
- El sistema debería actualizar automáticamente en 3 segundos
