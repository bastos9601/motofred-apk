import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../hooks/useTema';
import { FONT_SIZES, SPACING, ICON_SIZES, moderateScale } from '../utils/responsive';

export const Encabezado = ({ titulo, subtitulo, icono, accion, textoAccion, accionCerrar }) => {
  const { colores } = useTema();

  return (
    <View style={[estilos.contenedor, { backgroundColor: colores.fondoSecundario, borderBottomColor: colores.borde }]}>
      <View style={estilos.contenido}>
        <View style={[estilos.iconoContenedor, { backgroundColor: colores.temaOscuro ? '#10b98120' : '#ecfdf5' }]}>
          <Ionicons name={icono} size={ICON_SIZES.lg} color="#10b981" />
        </View>
        <View style={estilos.textos}>
          <Text style={[estilos.titulo, { color: colores.texto }]} numberOfLines={1}>{titulo}</Text>
          {subtitulo && <Text style={estilos.subtitulo} numberOfLines={1}>{subtitulo}</Text>}
        </View>
      </View>
      <View style={estilos.botonesAccion}>
        {accionCerrar && (
          <TouchableOpacity onPress={accionCerrar} style={estilos.botonCerrar}>
            <Ionicons name="log-out" size={ICON_SIZES.md} color="#ef4444" />
          </TouchableOpacity>
        )}
        {accion && (
          <TouchableOpacity onPress={accion} style={estilos.botonAccion}>
            <Ionicons name="add-circle" size={ICON_SIZES.md} color="#10b981" />
            {textoAccion && <Text style={estilos.textoAccion}>{textoAccion}</Text>}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const estilos = StyleSheet.create({
contenedor: {
  marginTop: 40, // 👈 mueve hacia abajo
  paddingHorizontal: SPACING.md,
  paddingVertical: SPACING.md,
  borderBottomWidth: 4,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 4,
  elevation: 2,
},
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.md,
  },
  iconoContenedor: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: moderateScale(50),
  },
  textos: {
    flex: 1,
  },
  titulo: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: '700',
  },
  subtitulo: {
    fontSize: FONT_SIZES.sm,
    color: '#10b981',
    marginTop: SPACING.xs,
    fontWeight: '600',
  },
  botonAccion: {
    alignItems: 'center',
    gap: SPACING.xs,
    marginLeft: SPACING.sm,
  },
  botonCerrar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(8),
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  botonesAccion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  textoAccion: {
    fontSize: FONT_SIZES.xs,
    color: '#10b981',
    fontWeight: '600',
  },
});
