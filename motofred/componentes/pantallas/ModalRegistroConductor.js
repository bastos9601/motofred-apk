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
import { SelectorDeslizable } from '../SelectorDeslizable';
import { validarNombre, validarTelefono } from '../../utils/validaciones';
import { subirFotoConductor, actualizarFotoConductor } from '../../servicios/fotoConductor';
import { FONT_SIZES, SPACING, moderateScale } from '../../utils/responsive';

export const ModalRegistroConductor = ({ visible, onClose, onGuardar, mototaxis, conductor }) => {
  const [nombre, setNombre] = useState('');
  const [dni, setDni] = useState('');
  const [telefono, setTelefono] = useState('');
  const [mototaxi_id, setMototaxi_id] = useState(null);
  const [fotoUri, setFotoUri] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [cargandoFoto, setCargandoFoto] = useState(false);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (conductor) {
      setNombre(conductor.nombre);
      setDni(conductor.dni || '');
      setTelefono(conductor.telefono);
      setMototaxi_id(conductor.mototaxi_id);
      setFotoUri(conductor.foto_url || null);
    } else {
      limpiar();
    }
  }, [conductor, visible]);

  const validar = () => {
    const nuevosErrores = {};

    if (!nombre || !validarNombre(nombre)) {
      nuevosErrores.nombre = 'Nombre requerido';
    }

    if (!telefono || !validarTelefono(telefono)) {
      nuevosErrores.telefono = 'Teléfono inválido';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarGuardar = async () => {
    if (!validar()) return;

    setCargando(true);
    
    // Si hay una foto nueva (URI local), subirla primero
    let fotoUrl = fotoUri;
    let fotoPublicId = conductor?.foto_public_id || null;

    if (fotoUri && fotoUri.startsWith('file://')) {
      setCargandoFoto(true);
      
      // Subir foto a Cloudinary
      const resultado = await subirFotoConductor(fotoUri, conductor?.id || 'temp');
      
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
    await onGuardar(nombre, dni, telefono, mototaxi_id, fotoUrl, fotoPublicId);
    setCargando(false);
  };

  const limpiar = () => {
    setNombre('');
    setDni('');
    setTelefono('');
    setMototaxi_id(null);
    setFotoUri(null);
    setErrores({});
  };

  const manejarCerrar = () => {
    limpiar();
    onClose();
  };

  // Transformar mototaxis al formato esperado (solo activas y no asignadas a otros conductores)
  const itemsMototaxis = mototaxis
    .filter((moto) => {
      // Si estamos editando, permitir la mototaxi actual del conductor
      if (conductor && moto.id === conductor.mototaxi_id) {
        return moto.estado === 'activo';
      }
      // Si no está asignada a ningún conductor, mostrarla
      const mostrar = moto.estado === 'activo' && !moto.conductor_id;
      console.log(`🚗 Mototaxi ${moto.placa}: estado=${moto.estado}, conductor_id=${moto.conductor_id}, mostrar=${mostrar}`);
      return mostrar;
    })
    .map((moto) => ({
      id: moto.id,
      nombre: moto.placa,
      subtitulo: moto.modelo,
    }));

  console.log(`📋 Mototaxis disponibles: ${itemsMototaxis.length} de ${mototaxis.length}`);

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={estilos.contenedor}>
        <View style={estilos.modal}>
          <View style={estilos.encabezado}>
            <Text style={estilos.titulo}>
              {conductor ? 'Editar Conductor' : 'Nuevo Conductor'}
            </Text>
            <TouchableOpacity onPress={manejarCerrar} disabled={cargando}>
              <Text style={estilos.cerrar}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={estilos.scroll}>
            <CapturadorFoto
              foto={fotoUri}
              onFotoSeleccionada={setFotoUri}
              cargando={cargandoFoto}
            />

            <EntradaTexto
              etiqueta="Nombre"
              valor={nombre}
              onChangeText={setNombre}
              placeholder="Juan Pérez"
              error={errores.nombre}
            />

            <EntradaTexto
              etiqueta="DNI"
              valor={dni}
              onChangeText={setDni}
              placeholder="12345678"
              tipo="numero"
            />

            <EntradaTexto
              etiqueta="Teléfono"
              valor={telefono}
              onChangeText={setTelefono}
              placeholder="3001234567"
              tipo="telefono"
              error={errores.telefono}
            />

            <SelectorDeslizable
              titulo="Asignar Mototaxi (Opcional)"
              items={itemsMototaxis}
              seleccionado={mototaxi_id}
              onSeleccionar={setMototaxi_id}
              placeholder="Sin asignar"
              icono="chevron-down"
            />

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
  botones: {
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
});
