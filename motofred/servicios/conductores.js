import { supabase } from './supabase';

// Registrar nuevo conductor
export const registrarConductor = async (nombre, dni, telefono, mototaxi_id = null, foto_url = null, foto_public_id = null) => {
  try {
    console.log('🔵 Iniciando registrarConductor:', { nombre, dni, telefono, mototaxi_id, foto_url });
    
    // Si se asigna mototaxi, registrar fecha de asignación
    const fecha_asignacion = mototaxi_id ? new Date().toISOString() : null;
    
    console.log('🔵 Datos a insertar:', { 
      nombre, 
      dni,
      telefono, 
      mototaxi_id,
      fecha_asignacion,
      foto_url,
      foto_public_id,
    });

    const { data, error } = await supabase
      .from('conductores')
      .insert([{ 
        nombre, 
        dni,
        telefono, 
        mototaxi_id,
        fecha_asignacion,
        es_deudor: false,
        dias_sin_pagar: 0,
        foto_url,
        foto_public_id,
      }])
      .select();

    if (error) {
      console.error('❌ Error de Supabase:', error);
      throw error;
    }
    
    console.log('✅ Conductor registrado:', data);
    
    // Si se asignó mototaxi, actualizar la tabla de mototaxis
    if (mototaxi_id && data && data.length > 0) {
      const conductor_id = data[0].id;
      const { error: errorMoto } = await supabase
        .from('mototaxis')
        .update({ conductor_id })
        .eq('id', mototaxi_id);
      
      if (errorMoto) {
        console.error('⚠️ Error al actualizar mototaxi:', errorMoto);
      } else {
        console.log('✅ Mototaxi actualizada con conductor_id');
      }
    }
    
    return { exito: true, datos: data };
  } catch (error) {
    console.error('❌ Error en registrarConductor:', error);
    return { exito: false, error: error.message };
  }
};

// Obtener todos los conductores
export const obtenerConductores = async () => {
  try {
    const { data, error } = await supabase
      .from('conductores')
      .select(`
        id, 
        nombre, 
        dni,
        telefono, 
        mototaxi_id, 
        fecha_asignacion, 
        es_deudor, 
        dias_sin_pagar, 
        foto_url, 
        foto_public_id, 
        created_at,
        mototaxis:mototaxi_id(id, placa, modelo, estado)
      `)
      .order('nombre', { ascending: true });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Actualizar conductor
export const actualizarConductor = async (id, nombre, dni, telefono, mototaxi_id, foto_url = null, foto_public_id = null) => {
  try {
    // Obtener conductor actual para verificar si se está asignando mototaxi
    const { data: conductorActual } = await supabase
      .from('conductores')
      .select('mototaxi_id, fecha_asignacion')
      .eq('id', id)
      .single();

    // Si no tenía mototaxi y ahora sí, registrar fecha de asignación
    let fecha_asignacion = conductorActual?.fecha_asignacion;
    if (!conductorActual?.mototaxi_id && mototaxi_id) {
      fecha_asignacion = new Date().toISOString();
    }

    const updateData = { 
      nombre, 
      dni,
      telefono, 
      mototaxi_id,
      fecha_asignacion
    };

    // Solo actualizar foto si se proporciona
    if (foto_url !== null) {
      updateData.foto_url = foto_url;
    }
    if (foto_public_id !== null) {
      updateData.foto_public_id = foto_public_id;
    }

    const { data, error } = await supabase
      .from('conductores')
      .update(updateData)
      .eq('id', id)
      .select();

    if (error) throw error;
    
    // Si cambió la mototaxi, actualizar ambas
    if (conductorActual?.mototaxi_id !== mototaxi_id) {
      // Limpiar la mototaxi anterior
      if (conductorActual?.mototaxi_id) {
        await supabase
          .from('mototaxis')
          .update({ conductor_id: null })
          .eq('id', conductorActual.mototaxi_id);
      }
      
      // Asignar la nueva mototaxi
      if (mototaxi_id) {
        await supabase
          .from('mototaxis')
          .update({ conductor_id: id })
          .eq('id', mototaxi_id);
      }
    }
    
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Eliminar conductor
export const eliminarConductor = async (id) => {
  try {
    // Obtener el conductor para saber qué mototaxi tiene asignada
    const { data: conductor } = await supabase
      .from('conductores')
      .select('mototaxi_id')
      .eq('id', id)
      .single();

    // Limpiar la mototaxi si tiene una asignada
    if (conductor?.mototaxi_id) {
      await supabase
        .from('mototaxis')
        .update({ conductor_id: null })
        .eq('id', conductor.mototaxi_id);
    }

    const { error } = await supabase
      .from('conductores')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { exito: true };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Marcar conductor como deudor
export const marcarComoDeudor = async (id) => {
  try {
    const { data, error } = await supabase
      .from('conductores')
      .update({ es_deudor: true })
      .eq('id', id)
      .select();

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Marcar conductor como pagado (no deudor)
export const marcarComoPagado = async (id) => {
  try {
    const { data, error } = await supabase
      .from('conductores')
      .update({ es_deudor: false, dias_sin_pagar: 0 })
      .eq('id', id)
      .select();

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Obtener conductores deudores
export const obtenerConductoresDeudores = async () => {
  try {
    const { data, error } = await supabase
      .from('conductores')
      .select('*')
      .eq('es_deudor', true)
      .order('nombre', { ascending: true });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Actualizar contador de días sin pagar
export const actualizarDiasSinPagar = async (id, dias) => {
  try {
    const { data, error } = await supabase
      .from('conductores')
      .update({ dias_sin_pagar: dias })
      .eq('id', id)
      .select();

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
