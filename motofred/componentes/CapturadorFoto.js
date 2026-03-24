import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { tomarFoto as tomarFotoConductor, seleccionarFotoGaleria as seleccionarFotoGaleriaConductor } from '../servicios/fotoConductor';
import { FONT_SIZES, SPACING, ICON_SIZES, moderateScale } from '../utils/responsive';

export const CapturadorFoto = ({ foto, onFotoSeleccionada, cargando = false, etiqueta = 'Foto del Conductor', tomarFoto = tomarFotoConductor, seleccionarFotoGaleria = seleccionarFotoGaleriaConductor }) => {
  const [mostrarOpciones, setMostrarOpciones] = useState(false);

  const manejarTomarFoto = async () => {
    const resultado = await tomarFoto();
    if (resultado.exito) {
      onFotoSeleccionada(resultado.uri);
      setMostrarOpciones(false);
    } else {
      Alert.alert('Error', resultado.error);
    }
  };

  const manejarSeleccionarGaleria = async () => {
    const resultado = await seleccionarFotoGaleria();
    if (resultado.exito) {
      onFotoSeleccionada(resultado.uri);
      setMostrarOpciones(false);
    } else {
      Alert.alert('Error', resultado.error);
    }
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>

      <TouchableOpacity
        style={[estilos.contenedorFoto, cargando && estilos.cargando]}
        onPress={() => !cargando && setMostrarOpciones(!mostrarOpciones)}
        disabled={cargando}
      >
        {foto ? (
          <>
            <Image source={{ uri: foto }} style={estilos.foto} />
            <View style={estilos.overlay}>
              <Ionicons name="camera" size={ICON_SIZES.lg} color="#fff" />
            </View>
          </>
        ) : (
          <View style={estilos.fotoVacia}>
            {cargando ? (
              <ActivityIndicator size="large" color="#10b981" />
            ) : (
              <>
                <Ionicons name="camera" size={ICON_SIZES['2xl']} color="#10b981" />
                <Text style={estilos.textoVacio}>Tomar foto</Text>
              </>
            )}
          </View>
        )}
      </TouchableOpacity>

      {mostrarOpciones && !cargando && (
        <View style={estilos.opciones}>
          <TouchableOpacity
            style={estilos.opcion}
            onPress={manejarTomarFoto}
          >
            <Ionicons name="camera" size={ICON_SIZES.md} color="#10b981" />
            <Text style={estilos.textoOpcion}>Tomar Foto</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={estilos.opcion}
            onPress={manejarSeleccionarGaleria}
          >
            <Ionicons name="image" size={ICON_SIZES.md} color="#10b981" />
            <Text style={estilos.textoOpcion}>Galería</Text>
          </TouchableOpacity>

          {foto && (
            <TouchableOpacity
              style={[estilos.opcion, estilos.opcionEliminar]}
              onPress={() => {
                onFotoSeleccionada(null);
                setMostrarOpciones(false);
              }}
            >
              <Ionicons name="trash" size={ICON_SIZES.md} color="#ef4444" />
              <Text style={[estilos.textoOpcion, { color: '#ef4444' }]}>
                Eliminar
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    marginVertical: SPACING.md,
  },
  etiqueta: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: '#374151',
    marginBottom: SPACING.md,
  },
  contenedorFoto: {
    width: '100%',
    height: moderateScale(200),
    borderRadius: moderateScale(12),
    backgroundColor: '#f3f4f6',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  cargando: {
    opacity: 0.6,
  },
  foto: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fotoVacia: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },
  textoVacio: {
    fontSize: FONT_SIZES.base,
    color: '#10b981',
    fontWeight: '600',
  },
  opciones: {
    marginTop: SPACING.md,
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  opcionEliminar: {
    borderBottomWidth: 0,
  },
  textoOpcion: {
    fontSize: FONT_SIZES.base,
    color: '#10b981',
    fontWeight: '600',
  },
});
