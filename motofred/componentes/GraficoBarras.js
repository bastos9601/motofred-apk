import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '../hooks/useTema';

export const GraficoBarras = ({ datos, titulo }) => {
  const { colores } = useTema();

  if (!datos || datos.length === 0) return null;

  const maxValor = Math.max(...datos.map((d) => d.valor));
  const escala = maxValor > 0 ? 100 / maxValor : 1;

  return (
    <View style={[estilos.contenedor, { backgroundColor: colores.fondoSecundario, borderColor: colores.borde }]}>
      <Text style={[estilos.titulo, { color: colores.texto }]}>{titulo}</Text>
      <View style={estilos.grafico}>
        {datos.map((item, index) => (
          <View key={index} style={estilos.barraContenedor}>
            <View style={estilos.barraInfo}>
              <Text style={[estilos.etiqueta, { color: colores.textoSecundario }]}>{item.label}</Text>
              <Text style={[estilos.valor, { color: colores.texto }]}>{item.valorFormato}</Text>
            </View>
            <View style={[estilos.barraFondo, { backgroundColor: colores.temaOscuro ? '#334155' : '#f3f4f6' }]}>
              <View
                style={[
                  estilos.barra,
                  {
                    width: `${item.valor * escala}%`,
                    backgroundColor: item.color || '#10b981',
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  grafico: {
    gap: 12,
  },
  barraContenedor: {
    gap: 8,
  },
  barraInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '600',
  },
  valor: {
    fontSize: 13,
    fontWeight: '700',
  },
  barraFondo: {
    height: 24,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barra: {
    height: '100%',
    borderRadius: 6,
  },
});
