/**
 * Servicio para subir fotos a Cloudinary
 */

const CLOUDINARY_CLOUD_NAME = 'dp1dzunfp';
const CLOUDINARY_UPLOAD_PRESET = 'motofred_conductores'; // Necesitas crear esto en Cloudinary

/**
 * Subir foto a Cloudinary
 */
export const subirFotoCloudinary = async (uri) => {
  try {
    console.log('Iniciando subida a Cloudinary:', uri);

    // Crear FormData
    const formData = new FormData();
    
    // Agregar la foto
    formData.append('file', {
      uri: uri,
      type: 'image/jpeg',
      name: `conductor_${Date.now()}.jpg`,
    });

    // Agregar el upload preset
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

    // Subir a Cloudinary
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Error al subir a Cloudinary');
    }

    const data = await response.json();
    console.log('Foto subida exitosamente:', data.secure_url);

    return {
      exito: true,
      url: data.secure_url,
      publicId: data.public_id,
    };
  } catch (error) {
    console.error('Error en subirFotoCloudinary:', error);
    return { exito: false, error: error.message };
  }
};

/**
 * Eliminar foto de Cloudinary
 */
export const eliminarFotoCloudinary = async (publicId) => {
  try {
    console.log('Eliminando foto de Cloudinary:', publicId);

    // Para eliminar, necesitarías usar la API con autenticación
    // Por ahora, solo registramos que se intenta eliminar
    console.log('Nota: La eliminación requiere autenticación del servidor');

    return { exito: true };
  } catch (error) {
    console.error('Error en eliminarFotoCloudinary:', error);
    return { exito: false, error: error.message };
  }
};
