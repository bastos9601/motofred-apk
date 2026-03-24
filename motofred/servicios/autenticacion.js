import { supabase } from './supabase';

// Registrar nuevo usuario
export const registrarUsuario = async (correo, contraseña) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email: correo,
      password: contraseña,
    });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Iniciar sesión
export const iniciarSesion = async (correo, contraseña) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: contraseña,
    });

    if (error) throw error;
    return { exito: true, datos: data };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Cerrar sesión
export const cerrarSesion = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { exito: true };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Obtener usuario actual
export const obtenerUsuarioActual = async () => {
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    return { exito: true, usuario: data.user };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
