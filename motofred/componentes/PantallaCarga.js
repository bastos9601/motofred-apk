import React, { useEffect } from 'react';
import { View, Image, StyleSheet, Animated, Text } from 'react-native';

export const PantallaCarga = ({ onFinish }) => {
  const scaleAnim = new Animated.Value(0.8);
  const opacityAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={estilos.contenedor}>
      <Animated.View
        style={[
          estilos.contenidoAnimado,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      >
        <Image
          source={require('../assets/images/icon.png')}
          style={estilos.logo}
        />
        <Text style={estilos.titulo}>MotoFred</Text>
        <Text style={estilos.subtitulo}>Gestión de Pagos</Text>
      </Animated.View>

      <View style={estilos.indicador}>
        <View style={estilos.puntoCargando} />
        <View style={[estilos.puntoCargando, { marginLeft: 8 }]} />
        <View style={[estilos.puntoCargando, { marginLeft: 8 }]} />
      </View>
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contenidoAnimado: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 30,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: '#9ca3af',
    fontWeight: '500',
  },
  indicador: {
    position: 'absolute',
    bottom: 60,
    flexDirection: 'row',
    alignItems: 'center',
  },
  puntoCargando: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
});
