import { Share } from 'react-native';
import { formatearMoneda, formatearFechaCorta, formatearHora24 } from '../utils/formato';

// Generar reporte en texto para compartir
export const generarReporteTexto = (pagos, titulo = 'Reporte de Pagos') => {
  try {
    let reporte = `📊 ${titulo}\n`;
    reporte += `${'='.repeat(50)}\n\n`;

    const totalPagado = pagos
      .filter((p) => p.estado === 'pagado')
      .reduce((sum, p) => sum + parseFloat(p.monto || 0), 0);

    const totalPendiente = pagos
      .filter((p) => p.estado === 'pendiente')
      .reduce((sum, p) => sum + parseFloat(p.monto || 0), 0);

    const totalGeneral = totalPagado + totalPendiente;

    reporte += `📈 RESUMEN\n`;
    reporte += `Total General: ${formatearMoneda(totalGeneral)}\n`;
    reporte += `✓ Pagado: ${formatearMoneda(totalPagado)}\n`;
    reporte += `⏳ Pendiente: ${formatearMoneda(totalPendiente)}\n\n`;

    reporte += `DETALLES\n`;
    reporte += `${'='.repeat(50)}\n\n`;

    pagos.forEach((pago) => {
      reporte += `👤 ${pago.conductores?.nombre || 'Conductor'}\n`;
      reporte += `   Monto: ${formatearMoneda(pago.monto)}\n`;
      reporte += `   Fecha: ${formatearFechaCorta(pago.fecha)}\n`;
      reporte += `   Hora: ${formatearHora24(pago.hora)}\n`;
      reporte += `   Estado: ${pago.estado === 'pagado' ? '✓ Pagado' : '⏳ Pendiente'}\n\n`;
    });

    reporte += `${'='.repeat(50)}\n`;
    reporte += `Generado: ${new Date().toLocaleString('es-PE')}\n`;
    reporte += `MotoFred - Gestión de Pagos\n`;

    return reporte;
  } catch (error) {
    return null;
  }
};

// Compartir reporte
export const compartirReporte = async (pagos, titulo = 'Reporte de Pagos') => {
  try {
    const reporte = generarReporteTexto(pagos, titulo);

    if (!reporte) {
      return { exito: false, error: 'No se pudo generar el reporte' };
    }

    await Share.share({
      message: reporte,
      title: titulo,
      url: undefined,
    });

    return { exito: true };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Copiar reporte al portapapeles
export const copiarReporte = async (pagos, titulo = 'Reporte de Pagos') => {
  try {
    const reporte = generarReporteTexto(pagos, titulo);

    if (!reporte) {
      return { exito: false, error: 'No se pudo generar el reporte' };
    }

    // Aquí iría la lógica para copiar al portapapeles
    // Por ahora solo retornamos el reporte
    return { exito: true, datos: reporte };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
