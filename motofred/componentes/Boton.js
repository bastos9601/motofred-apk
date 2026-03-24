import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FONT_SIZES, SPACING, moderateScale } from '../utils/responsive';

export const Boton = ({
  titulo,
  onPress,
  estilo = 'primario',
  cargando = false,
  deshabilitado = false,
  icono = null,
  tamaño = 'normal',
}) => {
  const getEstilos = () => {
    switch (estilo) {
      case 'primario':
        return estilosPrimario;
      case 'secundario':
        return estilosSecundario;
      case 'terciario':
        return estilosTerciario;
      default:
        return estilosPrimario;
    }
  };

  const getTamaño = () => {
    switch (tamaño) {
      case 'pequeño':
        return { 
          paddingVertical: SPACING.sm, 
          paddingHorizontal: SPACING.md, 
          fontSize: FONT_SIZES.sm 
        };
      case 'grande':
        return { 
          paddingVertical: SPACING.lg, 
          paddingHorizontal: SPACING.xl, 
          fontSize: FONT_SIZES.xl 
        };
      default:
        return { 
          paddingVertical: SPACING.md, 
          paddingHorizontal: SPACING.lg, 
          fontSize: FONT_SIZES.base 
        };
    }
  };

  const estilosActuales = getEstilos();
  const tamaños = getTamaño();

  return (
    <TouchableOpacity
      style={[
        estilosActuales.boton,
        tamaños,
        deshabilitado && estilosActuales.deshabilitado,
      ]}
      onPress={onPress}
      disabled={deshabilitado || cargando}
      activeOpacity={0.8}
    >
      {cargando ? (
        <ActivityIndicator color={estilosActuales.colorCargando} />
      ) : (
        <View style={estilosActuales.contenido}>
          {icono && <Ionicons name={icono} size={moderateScale(18)} color={estilosActuales.colorIcono} />}
          <Text style={[estilosActuales.texto, { fontSize: tamaños.fontSize }]}>
            {titulo}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const estilosPrimario = StyleSheet.create({
  boton: {
    backgroundColor: '#10b981',
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.sm,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  texto: {
    color: '#fff',
    fontWeight: '700',
  },
  colorIcono: '#fff',
  colorCargando: '#fff',
  deshabilitado: {
    backgroundColor: '#d1d5db',
    shadowOpacity: 0,
    elevation: 0,
  },
});

const estilosSecundario = StyleSheet.create({
  boton: {
    backgroundColor: '#ef4444',
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.sm,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  texto: {
    color: '#fff',
    fontWeight: '700',
  },
  colorIcono: '#fff',
  colorCargando: '#fff',
  deshabilitado: {
    backgroundColor: '#d1d5db',
    shadowOpacity: 0,
    elevation: 0,
  },
});

const estilosTerciario = StyleSheet.create({
  boton: {
    backgroundColor: '#f3f4f6',
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  texto: {
    color: '#374151',
    fontWeight: '700',
  },
  colorIcono: '#374151',
  colorCargando: '#374151',
  deshabilitado: {
    backgroundColor: '#f9fafb',
    borderColor: '#d1d5db',
  },
});
