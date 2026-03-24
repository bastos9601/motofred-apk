// Formatear moneda (Sol Peruano)
export const formatearMoneda = (monto) => {
  return `S/ ${parseFloat(monto).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
};

// Formatear hora en formato 24h
export const formatearHora24 = (hora) => {
  if (!hora) return '';
  return hora; // Ya viene en formato HH:MM:SS
};

// Formatear hora en formato 12h (AM/PM)
export const formatearHora12 = (hora) => {
  if (!hora) return '';
  const [horas, minutos, segundos] = hora.split(':');
  let h = parseInt(horas);
  const m = minutos;
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  h = h ? h : 12; // 0 debe ser 12
  return `${String(h).padStart(2, '0')}:${m} ${ampm}`;
};

// Formatear fecha
export const formatearFecha = (fecha) => {
  if (!fecha) return '';
  try {
    const [año, mes, día] = fecha.split('-');
    const date = new Date(año, parseInt(mes) - 1, parseInt(día));
    return date.toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch (error) {
    return fecha;
  }
};

// Formatear fecha corta
export const formatearFechaCorta = (fecha) => {
  if (!fecha) return '';
  try {
    const [año, mes, día] = fecha.split('-');
    return `${día}/${mes}/${año}`;
  } catch (error) {
    return fecha;
  }
};

// Obtener fecha actual en formato YYYY-MM-DD
export const obtenerFechaHoy = () => {
  try {
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const día = String(hoy.getDate()).padStart(2, '0');
    const fecha = `${año}-${mes}-${día}`;
    console.log('📅 obtenerFechaHoy:', fecha);
    return fecha;
  } catch (error) {
    console.error('❌ Error en obtenerFechaHoy:', error);
    return '2026-03-24'; // Fallback
  }
};

// Calcular total
export const calcularTotal = (pagos) => {
  return pagos.reduce((total, pago) => total + parseFloat(pago.monto || 0), 0);
};

// Contar pagos por estado
export const contarPorEstado = (pagos, estado) => {
  return pagos.filter((pago) => pago.estado === estado).length;
};
