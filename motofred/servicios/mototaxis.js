import { supabase } from './supabase';

// Registrar nuevo mototaxi
export const registrarMototaxi = async (placa, modelo, estado = 'activo', foto_url = null, foto_public_id = null) => {
  try {
    const { data, error } = await supabase
      .from('mototaxis')
      .insert([{ placa, modelo, estado, foto_url, foto_public_id }])
      .select();

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Obtener todos los mototaxis
export const obtenerMototaxis = async () => {
  try {
    const { data, error } = await supabase
      .from('mototaxis')
      .select('*')
      .order('placa', { ascending: true });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Actualizar mototaxi
export const actualizarMototaxi = async (id, placa, modelo, estado, foto_url = null, foto_public_id = null) => {
  try {
    const updateData = { placa, modelo, estado };
    if (foto_url) updateData.foto_url = foto_url;
    if (foto_public_id) updateData.foto_public_id = foto_public_id;

    const { data, error } = await supabase
      .from('mototaxis')
      .update(updateData)
      .eq('id', id)
      .select();

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Eliminar mototaxi
export const eliminarMototaxi = async (id) => {
  try {
    const { error } = await supabase
      .from('mototaxis')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return { exito: true };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
