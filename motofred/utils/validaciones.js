// Validar correo electrónico
export const validarCorreo = (correo) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(correo);
};

// Validar contraseña (mínimo 6 caracteres)
export const validarContraseña = (contraseña) => {
  return contraseña.length >= 6;
};

// Validar placa (formato básico)
export const validarPlaca = (placa) => {
  return placa.trim().length > 0;
};

// Validar nombre
export const validarNombre = (nombre) => {
  return nombre.trim().length > 0;
};

// Validar teléfono
export const validarTelefono = (telefono) => {
  return telefono.trim().length >= 7;
};

// Validar monto
export const validarMonto = (monto) => {
  const num = parseFloat(monto);
  return !isNaN(num) && num > 0;
};

// Validar fecha
export const validarFecha = (fecha) => {
  return fecha && fecha.trim().length > 0;
};
