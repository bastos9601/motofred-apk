import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

export const Alerta = ({ tipo = 'exito', mensaje, visible = true, duracion = 3000 }) => {
  const [mostrar, setMostrar] = useState(visible);
  const opacidad = new Animated.Value(visible ? 1 : 0);

  useEffect(() => {
    if (visible) {
      setMostrar(true);
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        Animated.timing(opacidad, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => setMostrar(false));
      }, duracion);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!mostrar) return null;

  const colores = {
    exito: { fondo: '#d1fae5', texto: '#065f46', borde: '#10b981' },
    error: { fondo: '#fee2e2', texto: '#7f1d1d', borde: '#ef4444' },
    info: { fondo: '#dbeafe', texto: '#0c2340', borde: '#3b82f6' },
  };

  const color = colores[tipo] || colores.info;

  return (
    <Animated.View style={[estilos.contenedor, { opacity: opacidad }]}>
      <View style={[estilos.alerta, { backgroundColor: color.fondo, borderLeftColor: color.borde }]}>
        <Text style={[estilos.texto, { color: color.texto }]}>{mensaje}</Text>
      </View>
    </Animated.View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    marginVertical: 10,
  },
  alerta: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  texto: {
    fontSize: 14,
    fontWeight: '500',
  },
});
