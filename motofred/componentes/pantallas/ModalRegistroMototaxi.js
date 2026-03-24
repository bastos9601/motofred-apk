import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { EntradaTexto } from '../EntradaTexto';
import { Boton } from '../Boton';
import { CapturadorFoto } from '../CapturadorFoto';
import { validarPlaca, validarNombre } from '../../utils/validaciones';
import { subirFotoMototaxi, tomarFoto, seleccionarFotoGaleria } from '../../servicios/fotoMototaxi';
import { FONT_SIZES, SPACING, moderateScale } from '../../utils/responsive';

export const ModalRegistroMototaxi = ({ visible, onClose, onGuardar, mototaxi }) => {
  const [placa, setPlaca] = useState('');
  const [modelo, setModelo] = useState('');
  const [estado, setEstado] = useState('activo');
  const [fotoUri, setFotoUri] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [cargandoFoto, setCargandoFoto] = useState(false);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (mototaxi) {
      setPlaca(mototaxi.placa);
      setModelo(mototaxi.modelo);
      setEstado(mototaxi.estado);
      setFotoUri(mototaxi.foto_url || null);
    } else {
      limpiar();
    }
  }, [mototaxi, visible]);

  const validar = () => {
    const nuevosErrores = {};

    if (!placa || !validarPlaca(placa)) {
      nuevosErrores.placa = 'Placa requerida';
    }

    if (!modelo || !validarNombre(modelo)) {
      nuevosErrores.modelo = 'Modelo requerido';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarGuardar = async () => {
    if (!validar()) return;

    setCargando(true);
    
    // Si hay una foto nueva (URI local), subirla primero
    let fotoUrl = fotoUri;
    let fotoPublicId = mototaxi?.foto_public_id || null;

    if (fotoUri && fotoUri.startsWith('file://')) {
      setCargandoFoto(true);
      
      // Subir foto a Cloudinary
      const resultado = await subirFotoMototaxi(fotoUri, mototaxi?.id || 'temp');
      
      if (resultado.exito) {
        fotoUrl = resultado.url;
        fotoPublicId = resultado.publicId;
      } else {
        Alert.alert('Error', 'No se pudo subir la foto: ' + resultado.error);
        setCargando(false);
        setCargandoFoto(false);
        return;
      }
      
      setCargandoFoto(false);
    }

    // Pasar la foto URL al callback
    await onGuardar(placa, modelo, estado, fotoUrl, fotoPublicId);
    setCargando(false);
  };

  const limpiar = () => {
    setPlaca('');
    setModelo('');
    setEstado('activo');
    setFotoUri(null);
    setErrores({});
  };

  const manejarCerrar = () => {
    limpiar();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={estilos.contenedor}>
        <View style={estilos.modal}>
          <View style={estilos.encabezado}>
            <Text style={estilos.titulo}>
              {mototaxi ? 'Editar Mototaxi' : 'Nuevo Mototaxi'}
            </Text>
            <TouchableOpacity onPress={manejarCerrar}>
              <Text style={estilos.cerrar}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={estilos.scroll}>
            <CapturadorFoto
              foto={fotoUri}
              onFotoSeleccionada={setFotoUri}
              cargando={cargandoFoto}
              etiqueta="Foto de la Mototaxi"
              tomarFoto={tomarFoto}
              seleccionarFotoGaleria={seleccionarFotoGaleria}
            />

            <EntradaTexto
              etiqueta="Placa"
              valor={placa}
              onChangeText={setPlaca}
              placeholder="ABC-123"
              error={errores.placa}
            />

            <EntradaTexto
              etiqueta="Modelo"
              valor={modelo}
              onChangeText={setModelo}
              placeholder="Bajaj Pulsar 200"
              error={errores.modelo}
            />

            <Text style={estilos.label}>Estado</Text>
            <View style={estilos.listaEstados}>
              {['activo', 'mantenimiento'].map((est) => (
                <TouchableOpacity
                  key={est}
                  style={[
                    estilos.itemEstado,
                    estado === est && estilos.itemSeleccionado,
                  ]}
                  onPress={() => setEstado(est)}
                >
                  <Text
                    style={[
                      estilos.textoEstado,
                      estado === est && estilos.textoSeleccionado,
                    ]}
                  >
                    {est === 'activo' ? '✓ Activo' : '🔧 Mantenimiento'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={estilos.botones}>
              <Boton
                titulo={cargandoFoto ? 'Subiendo foto...' : 'Guardar'}
                onPress={manejarGuardar}
                cargando={cargando}
                deshabilitado={cargando || cargandoFoto}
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
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    maxHeight: '90%',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  titulo: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: '#1f2937',
  },
  cerrar: {
    fontSize: moderateScale(24),
    color: '#6b7280',
  },
  scroll: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: '#374151',
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  listaEstados: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  itemEstado: {
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: moderateScale(8),
    backgroundColor: '#f9fafb',
    alignItems: 'center',
  },
  itemSeleccionado: {
    backgroundColor: '#d1fae5',
    borderColor: '#10b981',
  },
  textoEstado: {
    fontSize: FONT_SIZES.xs,
    color: '#374151',
    fontWeight: '500',
  },
  textoSeleccionado: {
    color: '#065f46',
    fontWeight: 'bold',
  },
  botones: {
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
});
