import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { EntradaTexto } from '../EntradaTexto';
import { Boton } from '../Boton';
import { SelectorDeslizable } from '../SelectorDeslizable';
import { validarMonto } from '../../utils/validaciones';
import { FONT_SIZES, SPACING, moderateScale } from '../../utils/responsive';

export const ModalRegistroPago = ({ visible, onClose, onGuardar, conductores }) => {
  const [conductor_id, setConductor_id] = useState(null);
  const [monto, setMonto] = useState('');
  const [metodo_pago, setMetodo_pago] = useState('efectivo');
  const [cargando, setCargando] = useState(false);
  const [errores, setErrores] = useState({});

  const validar = () => {
    const nuevosErrores = {};

    if (!conductor_id) {
      nuevosErrores.conductor = 'Selecciona un conductor';
    }

    if (!monto) {
      nuevosErrores.monto = 'El monto es requerido';
    } else if (!validarMonto(monto)) {
      nuevosErrores.monto = 'Monto inválido';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarGuardar = async () => {
    if (!validar()) return;

    setCargando(true);
    await onGuardar(conductor_id, parseFloat(monto), metodo_pago);
    setCargando(false);
    limpiar();
  };

  const limpiar = () => {
    setConductor_id(null);
    setMonto('');
    setMetodo_pago('efectivo');
    setErrores({});
  };

  const manejarCerrar = () => {
    limpiar();
    onClose();
  };

  // Transformar conductores al formato esperado por SelectorDeslizable
  const itemsConductores = conductores.map((conductor) => ({
    id: conductor.id,
    nombre: conductor.nombre,
    subtitulo: conductor.telefono,
  }));

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={estilos.contenedor}>
        <View style={estilos.modal}>
          <View style={estilos.encabezado}>
            <Text style={estilos.titulo}>Registrar Pago</Text>
            <TouchableOpacity onPress={manejarCerrar}>
              <Text style={estilos.cerrar}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={estilos.scroll}>
            <SelectorDeslizable
              titulo="Conductor"
              items={itemsConductores}
              seleccionado={conductor_id}
              onSeleccionar={setConductor_id}
              placeholder="Selecciona un conductor"
              icono="chevron-down"
            />

            {errores.conductor && (
              <Text style={estilos.error}>{errores.conductor}</Text>
            )}

            <EntradaTexto
              etiqueta="Monto"
              valor={monto}
              onChangeText={setMonto}
              placeholder="0"
              tipo="numero"
              error={errores.monto}
            />

            <Text style={estilos.label}>Método de Pago</Text>
            <View style={estilos.metodoPagoContenedor}>
              {[
                { id: 'efectivo', label: '💵 Efectivo', icono: 'cash' },
                { id: 'yape', label: '📱 Yape', icono: 'phone-portrait' },
              ].map((metodo) => (
                <TouchableOpacity
                  key={metodo.id}
                  style={[
                    estilos.botonMetodo,
                    metodo_pago === metodo.id && estilos.botonMetodoActivo,
                  ]}
                  onPress={() => setMetodo_pago(metodo.id)}
                >
                  <Ionicons
                    name={metodo.icono}
                    size={24}
                    color={metodo_pago === metodo.id ? '#fff' : '#10b981'}
                  />
                  <Text
                    style={[
                      estilos.textoMetodo,
                      metodo_pago === metodo.id && estilos.textoMetodoActivo,
                    ]}
                  >
                    {metodo.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={estilos.infoAutomatica}>
              <Ionicons name="information-circle" size={18} color="#10b981" />
              <Text style={estilos.textoInfo}>Se guardará automáticamente como pagado</Text>
            </View>

            <View style={estilos.botones}>
              <Boton
                titulo="Guardar"
                onPress={manejarGuardar}
                cargando={cargando}
                deshabilitado={cargando}
                icono="checkmark"
              />
              <Boton
                titulo="Cancelar"
                onPress={manejarCerrar}
                estilo="secundario"
                deshabilitado={cargando}
                icono="close"
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  cerrar: {
    fontSize: 24,
    color: '#6b7280',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  label: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: '#374151',
    marginBottom: SPACING.md,
    marginTop: SPACING.md,
  },
  error: {
    color: '#ef4444',
    fontSize: 12,
    marginBottom: 12,
    fontWeight: '600',
  },
  metodoPagoContenedor: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  botonMetodo: {
    flex: 1,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: moderateScale(12),
    borderWidth: 2,
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  botonMetodoActivo: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  textoMetodo: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: '#10b981',
  },
  textoMetodoActivo: {
    color: '#fff',
  },
  infoAutomatica: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#ecfdf5',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#d1fae5',
  },
  textoInfo: {
    fontSize: 13,
    color: '#065f46',
    fontWeight: '600',
    flex: 1,
  },
  botones: {
    gap: 8,
    marginTop: 20,
  },
});
