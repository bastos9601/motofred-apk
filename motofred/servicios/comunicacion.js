import { Linking } from 'react-native';

// Realizar llamada telefónica
export const realizarLlamada = async (telefono) => {
  try {
    if (!telefono) {
      return { exito: false, error: 'Teléfono no disponible' };
    }

    const url = `tel:${telefono}`;
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return { exito: true };
    } else {
      return { exito: false, error: 'No se puede realizar llamadas' };
    }
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Enviar mensaje por WhatsApp
export const enviarWhatsApp = async (telefono, mensaje = '') => {
  try {
    if (!telefono) {
      return { exito: false, error: 'Teléfono no disponible' };
    }

    // Limpiar el teléfono (remover espacios, guiones, etc.)
    const telefonoLimpio = telefono.replace(/\D/g, '');

    // Agregar código de país si no lo tiene (Perú +51)
    let numeroFormato = telefonoLimpio;
    if (!telefonoLimpio.startsWith('51')) {
      numeroFormato = '51' + telefonoLimpio;
    }

    // Codificar el mensaje
    const mensajeCodificado = encodeURIComponent(mensaje);

    // URL de WhatsApp
    const url = `https://wa.me/${numeroFormato}?text=${mensajeCodificado}`;

    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return { exito: true };
    } else {
      return { exito: false, error: 'WhatsApp no está instalado' };
    }
  } catch (error) {
    return { exito: false, error: error.message };
  }
};

// Enviar SMS
export const enviarSMS = async (telefono, mensaje = '') => {
  try {
    if (!telefono) {
      return { exito: false, error: 'Teléfono no disponible' };
    }

    const mensajeCodificado = encodeURIComponent(mensaje);
    const url = `sms:${telefono}?body=${mensajeCodificado}`;

    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      return { exito: true };
    } else {
      return { exito: false, error: 'No se puede enviar SMS' };
    }
  } catch (error) {
    return { exito: false, error: error.message };
  }
};
