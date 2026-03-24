import * as ImagePicker from 'expo-image-picker';
import { subirFotoCloudinary, eliminarFotoCloudinary } from './cloudinary';

/**
 * Solicitar permisos de cámara
 */
export const solicitarPermisosCamara = async () => {
  try {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error solicitando permisos de cámara:', error);
    return false;
  }
};

/**
 * Solicitar permisos de galería
 */
export const solicitarPermisosGaleria = async () => {
  try {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error solicitando permisos de galería:', error);
    return false;
  }
};

/**
 * Tomar foto con la cámara
 */
export const tomarFoto = async () => {
  try {
    const permiso = await solicitarPermisosCamara();
    if (!permiso) {
      return { exito: false, error: 'Permiso de cámara denegado' };
    }

    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.8,
    });

    if (resultado.canceled) {
      return { exito: false, error: 'Captura cancelada' };
    }

    return { exito: true, uri: resultado.assets[0].uri };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

/**
 * Seleccionar foto de la galería
 */
export const seleccionarFotoGaleria = async () => {
  try {
    const permiso = await solicitarPermisosGaleria();
    if (!permiso) {
      return { exito: false, error: 'Permiso de galería denegado' };
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: false,
      quality: 0.8,
    });

    if (resultado.canceled) {
      return { exito: false, error: 'Selección cancelada' };
    }

    return { exito: true, uri: resultado.assets[0].uri };
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

/**
 * Subir foto a Cloudinary
 */
export const subirFotoMototaxi = async (uri, mototaxi_id) => {
  try {
    console.log('Iniciando subida de foto de mototaxi:', uri);

    // Subir a Cloudinary
    const resultado = await subirFotoCloudinary(uri);

    if (!resultado.exito) {
      throw new Error(resultado.error);
    }

    console.log('Foto de mototaxi subida exitosamente');

    return {
      exito: true,
      url: resultado.url,
      publicId: resultado.publicId,
    };
  } catch (error) {
    console.error('Error en subirFotoMototaxi:', error);
    return { exito: false, error: error.message };
  }
};

/**
 * Eliminar foto de Cloudinary
 */
export const eliminarFotoMototaxi = async (publicId) => {
  try {
    const resultado = await eliminarFotoCloudinary(publicId);
    return resultado;
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
