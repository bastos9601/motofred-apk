import { supabase } from './supabase';
import { marcarComoDeudor, actualizarDiasSinPagar } from './conductores';

/**
 * Valida si un conductor debe ser marcado como deudor
 * Un conductor es deudor si:
 * 1. Tiene mototaxi asignada (fecha_asignacion no es null)
 * 2. No ha pagado en los últimos X días (configurable)
 */
export const validarYMarcarDeudores = async (diasParaDeuda = 1) => {
  try {
    // Obtener todos los conductores con mototaxi asignada
    const { data: conductores, error: errorConductores } = await supabase
      .from('conductores')
      .select('id, nombre, fecha_asignacion, es_deudor')
      .not('fecha_asignacion', 'is', null);

    if (errorConductores) throw errorConductores;

    const ahora = new Date();
    const resultados = [];

    for (const conductor of conductores) {
      // Calcular días desde la asignación
      const fechaAsignacion = new Date(conductor.fecha_asignacion);
      const diasTranscurridos = Math.floor(
        (ahora - fechaAsignacion) / (1000 * 60 * 60 * 24)
      );

      // Obtener último pago del conductor
      const { data: pagos, error: errorPagos } = await supabase
        .from('pagos')
        .select('fecha')
        .eq('conductor_id', conductor.id)
        .eq('estado', 'pagado')
        .order('fecha', { ascending: false })
        .limit(1);

      if (errorPagos) throw errorPagos;

      let debeSerDeudor = false;
      let diasSinPagar = 0;

      if (pagos.length === 0) {
        // Nunca ha pagado
        debeSerDeudor = diasTranscurridos >= diasParaDeuda;
        diasSinPagar = diasTranscurridos;
      } else {
        // Calcular días desde el último pago
        const ultimoPago = new Date(pagos[0].fecha);
        diasSinPagar = Math.floor(
          (ahora - ultimoPago) / (1000 * 60 * 60 * 24)
        );
        debeSerDeudor = diasSinPagar >= diasParaDeuda;
      }

      // Actualizar estado si es necesario
      if (debeSerDeudor && !conductor.es_deudor) {
        await marcarComoDeudor(conductor.id);
        await actualizarDiasSinPagar(conductor.id, diasSinPagar);
        resultados.push({
          conductor_id: conductor.id,
          nombre: conductor.nombre,
          accion: 'marcado_como_deudor',
          diasSinPagar,
        });
      } else if (!debeSerDeudor && conductor.es_deudor) {
        // Si ya no debe ser deudor, actualizar
        const { error } = await supabase
          .from('conductores')
          .update({ es_deudor: false, dias_sin_pagar: 0 })
          .eq('id', conductor.id);

        if (error) throw error;
        resultados.push({
          conductor_id: conductor.id,
          nombre: conductor.nombre,
          accion: 'marcado_como_pagado',
        });
      } else if (conductor.es_deudor) {
        // Actualizar contador de días
        await actualizarDiasSinPagar(conductor.id, diasSinPagar);
      }
    }

    return { exito: true, resultados };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

/**
 * Obtener resumen de deudores
 */
export const obtenerResumenDeudores = async () => {
  try {
    const { data, error } = await supabase
      .from('conductores')
      .select('id, nombre, telefono, dias_sin_pagar, mototaxis(placa)')
      .eq('es_deudor', true)
      .order('dias_sin_pagar', { ascending: false });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
