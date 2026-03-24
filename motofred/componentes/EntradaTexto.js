import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';

export const EntradaTexto = ({
  etiqueta,
  valor,
  onChangeText,
  placeholder,
  tipo = 'default',
  multilinea = false,
  error = null,
  secureTextEntry = false,
  estilo = null,
}) => {
  const tiposEntrada = {
    email: 'email-address',
    telefono: 'phone-pad',
    numero: 'numeric',
    default: 'default',
  };

  return (
    <View style={estilos.contenedor}>
      {etiqueta && <Text style={estilos.etiqueta}>{etiqueta}</Text>}
      <TextInput
        style={[estilos.entrada, error && estilos.error, multilinea && estilos.multilinea, estilo]}
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={tiposEntrada[tipo]}
        multiline={multilinea}
        numberOfLines={multilinea ? 4 : 1}
        placeholderTextColor="#9ca3af"
        secureTextEntry={secureTextEntry}
      />
      {error && <Text style={estilos.textoError}>{error}</Text>}
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    marginVertical: 10,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  entrada: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1f2937',
    backgroundColor: '#f9fafb',
  },
  multilinea: {
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  error: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  textoError: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
});
