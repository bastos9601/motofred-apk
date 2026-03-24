import { useState, useEffect } from 'react';
import { supabase } from '../servicios/supabase';
import {
  obtenerPagosDia,
  obtenerPagosConductor,
  obtenerPagosRango,
  obtenerDeudores,
  registrarPago,
  marcarPagoComoPagado,
  eliminarPago,
} from '../servicios/pagos';

export const usePagos = () => {
  const [pagos, setPagos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [fechaActual, setFechaActual] = useState(new Date().toISOString().split('T')[0]);

  const cargarPagosDia = async (fecha) => {
    setCargando(true);
    setError(null);
    setFechaActual(fecha);
    const resultado = await obtenerPagosDia(fecha);
    if (resultado.exito) {
      setPagos(resultado.datos);
    } else {
      setError(resultado.error);
    }
    setCargando(false);
  };

  useEffect(() => {
    cargarPagosDia(fechaActual);

    // Suscribirse a cambios en tiempo real
    const suscripcion = supabase
      .channel('pagos-cambios')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'pagos' },
        () => {
          cargarPagosDia(fechaActual);
        }
      )
      .subscribe();

    return () => {
      suscripcion.unsubscribe();
    };
  }, []);

  const cargarPagosConductor = async (conductor_id) => {
    setCargando(true);
    setError(null);
    const resultado = await obtenerPagosConductor(conductor_id);
    if (resultado.exito) {
      setPagos(resultado.datos);
    } else {
      setError(resultado.error);
    }
    setCargando(false);
  };

  const cargarPagosRango = async (fechaInicio, fechaFin) => {
    setCargando(true);
    setError(null);
    const resultado = await obtenerPagosRango(fechaInicio, fechaFin);
    if (resultado.exito) {
      setPagos(resultado.datos);
    } else {
      setError(resultado.error);
    }
    setCargando(false);
  };

  const cargarDeudores = async () => {
    setCargando(true);
    setError(null);
    const resultado = await obtenerDeudores();
    if (resultado.exito) {
      setPagos(resultado.datos);
    } else {
      setError(resultado.error);
    }
    setCargando(false);
  };

  const guardarPago = async (conductor_id, monto, fecha, metodo_pago = 'efectivo') => {
    setCargando(true);
    setError(null);
    const resultado = await registrarPago(conductor_id, monto, fecha, metodo_pago);
    if (resultado.exito) {
      await cargarPagosDia(fecha);
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  const marcarPagado = async (id, fecha) => {
    setCargando(true);
    setError(null);
    const resultado = await marcarPagoComoPagado(id);
    if (resultado.exito) {
      await cargarPagosDia(fecha);
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  const eliminarPagoItem = async (id, fecha) => {
    setCargando(true);
    setError(null);
    const resultado = await eliminarPago(id);
    if (resultado.exito) {
      await cargarPagosDia(fecha);
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  return {
    pagos,
    cargando,
    error,
    cargarPagosDia,
    cargarPagosConductor,
    cargarPagosRango,
    cargarDeudores,
    guardarPago,
    marcarPagado,
    eliminarPagoItem,
  };
};
