import { useState, useEffect } from 'react';
import { supabase } from '../servicios/supabase';
import {
  obtenerConductores,
  registrarConductor,
  actualizarConductor,
  eliminarConductor,
  obtenerConductoresDeudores,
} from '../servicios/conductores';
import { validarYMarcarDeudores } from '../servicios/validacionDeudores';

export const useConductores = () => {
  const [conductores, setConductores] = useState([]);
  const [deudores, setDeudores] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const cargarConductores = async () => {
    setCargando(true);
    setError(null);
    console.log('📋 cargarConductores: Iniciando...');
    const resultado = await obtenerConductores();
    console.log('📋 cargarConductores: Resultado:', resultado);
    if (resultado.exito) {
      console.log('📋 cargarConductores: Conductores cargados:', resultado.datos.length);
      setConductores(resultado.datos);
    } else {
      console.error('📋 cargarConductores: Error:', resultado.error);
      setError(resultado.error);
    }
    setCargando(false);
  };

  const cargarDeudores = async () => {
    setCargando(true);
    setError(null);
    const resultado = await obtenerConductoresDeudores();
    if (resultado.exito) {
      setDeudores(resultado.datos);
    } else {
      setError(resultado.error);
    }
    setCargando(false);
  };

  const validarDeudores = async (diasParaDeuda = 1) => {
    const resultado = await validarYMarcarDeudores(diasParaDeuda);
    if (resultado.exito) {
      await cargarConductores();
      await cargarDeudores();
    }
    return resultado;
  };

  useEffect(() => {
    cargarConductores();
    cargarDeudores();

    // Suscribirse a cambios en tiempo real
    const suscripcion = supabase
      .channel('conductores-cambios')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'conductores' },
        () => {
          cargarConductores();
          cargarDeudores();
        }
      )
      .subscribe();

    return () => {
      suscripcion.unsubscribe();
    };
  }, []);

  const guardarConductor = async (nombre, dni, telefono, mototaxi_id, foto_url = null, foto_public_id = null, onMototaxisActualizar = null) => {
    console.log('🟢 guardarConductor llamado con:', { nombre, dni, telefono, mototaxi_id, foto_url, foto_public_id });
    setCargando(true);
    setError(null);
    
    const resultado = await registrarConductor(nombre, dni, telefono, mototaxi_id, foto_url, foto_public_id);
    console.log('🟢 Resultado de registrarConductor:', resultado);
    
    if (resultado.exito) {
      console.log('🟢 Éxito, cargando conductores...');
      await cargarConductores();
      // Recargar mototaxis si se proporciona la función
      if (onMototaxisActualizar) {
        console.log('🟢 Recargando mototaxis...');
        await onMototaxisActualizar();
      }
      console.log('🟢 Conductores cargados');
      return { exito: true };
    } else {
      console.error('🟢 Error:', resultado.error);
      setError(resultado.error);
      setCargando(false);
      return { exito: false, error: resultado.error };
    }
  };

  const actualizarItem = async (id, nombre, dni, telefono, mototaxi_id, foto_url = null, foto_public_id = null, onMototaxisActualizar = null) => {
    setCargando(true);
    setError(null);
    const resultado = await actualizarConductor(id, nombre, dni, telefono, mototaxi_id, foto_url, foto_public_id);
    if (resultado.exito) {
      await cargarConductores();
      // Recargar mototaxis si se proporciona la función
      if (onMototaxisActualizar) {
        await onMototaxisActualizar();
      }
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  const eliminarItem = async (id) => {
    setCargando(true);
    setError(null);
    const resultado = await eliminarConductor(id);
    if (resultado.exito) {
      await cargarConductores();
      return { exito: true };
    } else {
      setError(resultado.error);
      return { exito: false, error: resultado.error };
    }
  };

  return {
    conductores,
    deudores,
    cargando,
    error,
    cargarConductores,
    cargarDeudores,
    validarDeudores,
    guardarConductor,
    actualizarItem,
    eliminarItem,
  };
};
