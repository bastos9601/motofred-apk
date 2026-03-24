import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

export const Cargando = ({ mensaje = 'Cargando...' }) => {
  return (
    <View style={estilos.contenedor}>
      <ActivityIndicator size="large" color="#10b981" />
      <Text style={estilos.texto}>{mensaje}</Text>
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
  },
  texto: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
  },
});
