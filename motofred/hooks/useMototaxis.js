import { useState, useEffect } from 'react';
import { supabase } from '../servicios/supabase';
import {
  obtenerMototaxis,
  registrarMototaxi,
  actualizarMototaxi,
  eliminarMototaxi,
} from '../servicios/mototaxis';

export const useMototaxis = () => {
  const [mototaxis, setMototaxis] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const cargarMototaxis = async () => {
    setCargando(true);
    setError(null);
    const resultado = await obtenerMototaxis();
    if (resultado.exito) {
      setMototaxis(resultado.datos);
    } else {
      setError(resultado.error);
    }
    setCargando(false);
  };

  useEffect(() => {
    cargarMototaxis();

    // Suscribirse a cambios en tiempo real
    const suscripcion = supabase
      .channel('mototaxis-cambios')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'mototaxis' },
        () => {
          console.log('🔄 Cambio detectado en mototaxis, recargando...');
          cargarMototaxis();
        }
      )
      .subscribe();

    return () => {
      suscripcion.unsubscribe();
    };
  }, []);

  const guardarMototaxi = async (placa, modelo, estado, foto_url = null, foto_public_id = null) => {
    setCargando(true);
    setError(null);
    const resultado = await registrarMototaxi(placa, modelo, estado, foto_url, foto_public_id);
    if (resultado.exito) {
      await cargarMototaxis();
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  const actualizarItem = async (id, placa, modelo, estado, foto_url = null, foto_public_id = null) => {
    setCargando(true);
    setError(null);
    const resultado = await actualizarMototaxi(id, placa, modelo, estado, foto_url, foto_public_id);
    if (resultado.exito) {
      await cargarMototaxis();
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  const eliminarItem = async (id) => {
    setCargando(true);
    setError(null);
    const resultado = await eliminarMototaxi(id);
    if (resultado.exito) {
      await cargarMototaxis();
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  return {
    mototaxis,
    cargando,
    error,
    cargarMototaxis,
    guardarMototaxi,
    actualizarItem,
    eliminarItem,
  };
};
