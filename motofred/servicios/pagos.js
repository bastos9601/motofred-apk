import { supabase } from './supabase';
import { marcarComoPagado } from './conductores';

// Registrar nuevo pago (automáticamente como pagado)
export const registrarPago = async (conductor_id, monto, fecha, metodo_pago = 'efectivo') => {
  try {
    // Obtener la hora actual
    const ahora = new Date();
    const hora = ahora.toTimeString().split(' ')[0]; // Formato HH:MM:SS

    console.log('💰 Registrando pago:', { conductor_id, monto, fecha, hora, metodo_pago });

    const { data, error } = await supabase
      .from('pagos')
      .insert([{ 
        conductor_id, 
        monto, 
        fecha, 
        hora,
        metodo_pago,
        estado: 'pagado' 
      }])
      .select();

    if (error) throw error;

    console.log('💰 Pago registrado:', data);

    // Marcar conductor como pagado (no deudor)
    await marcarComoPagado(conductor_id);

    return { exito: true, datos: data };
  } catch (error) {
    console.error('💰 Error al registrar pago:', error);
    return { exito: false, error: error.message };
  }
};

// Obtener pagos del día
export const obtenerPagosDia = async (fecha) => {
  try {
    const { data, error } = await supabase
      .from('pagos')
      .select('*, conductores(nombre, telefono)')
      .eq('fecha', fecha)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Obtener pagos por conductor
export const obtenerPagosConductor = async (conductor_id) => {
  try {
    const { data, error } = await supabase
      .from('pagos')
      .select('*')
      .eq('conductor_id', conductor_id)
      .order('fecha', { ascending: false });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Marcar pago como pagado (actualizar estado del pago)
export const marcarPagoComoPagado = async (id) => {
  try {
    const { data, error } = await supabase
      .from('pagos')
      .update({ estado: 'pagado' })
      .eq('id', id)
      .select();

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Obtener pagos en rango de fechas
export const obtenerPagosRango = async (fechaInicio, fechaFin) => {
  try {
    const { data, error } = await supabase
      .from('pagos')
      .select('*, conductores(nombre)')
      .gte('fecha', fechaInicio)
      .lte('fecha', fechaFin)
      .order('fecha', { ascending: false });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Obtener deudores
export const obtenerDeudores = async () => {
  try {
    const { data, error } = await supabase
      .from('pagos')
      .select('*, conductores(nombre, telefono)')
      .eq('estado', 'pendiente')
      .order('fecha', { ascending: true });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Eliminar pago
export const eliminarPago = async (id) => {
  try {
    const { error } = await supabase
      .from('pagos')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { exito: true };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
