import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FONT_SIZES, SPACING, moderateScale } from '../utils/responsive';

export const Tarjeta = ({
  titulo,
  contenido,
  estado = null,
  onPress = null,
  acciones = null,
  icono = null,
}) => {
  const getColorEstado = () => {
    switch (estado) {
      case 'pagado':
        return '#10b981';
      case 'pendiente':
        return '#ef4444';
      case 'activo':
        return '#10b981';
      case 'inactivo':
        return '#9ca3af';
      default:
        return '#6b7280';
    }
  };

  const getTextoEstado = () => {
    if (!estado) return '';
    return estado.charAt(0).toUpperCase() + estado.slice(1);
  };

  const colorEstado = getColorEstado();

  return (
    <TouchableOpacity
      style={estilos.tarjeta}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={estilos.encabezado}>
        <View style={estilos.tituloContenedor}>
          {icono && <Text style={estilos.icono}>{icono}</Text>}
          <Text style={estilos.titulo} numberOfLines={1}>{titulo}</Text>
        </View>
        {estado && (
          <View style={[estilos.badge, { backgroundColor: colorEstado + '20', borderColor: colorEstado }]}>
            <Text style={[estilos.textoEstado, { color: colorEstado }]} numberOfLines={1}>
              {getTextoEstado()}
            </Text>
          </View>
        )}
      </View>

      <View style={estilos.contenido}>{contenido}</View>

      {acciones && <View style={estilos.acciones}>{acciones}</View>}
    </TouchableOpacity>
  );
};

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    marginVertical: SPACING.sm,
    marginHorizontal: 0,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  tituloContenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
  },
  icono: {
    fontSize: moderateScale(24),
  },
  titulo: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#1f2937',
    flex: 1,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: moderateScale(8),
    borderWidth: 1,
    marginLeft: SPACING.sm,
  },
  textoEstado: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  contenido: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  acciones: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    gap: SPACING.sm,
  },
});
