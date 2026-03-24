import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { moderateScale } from '../../utils/responsive';

export const ModalFotoConductor = ({ visible, onClose, foto_url, nombre }) => {
  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <View style={estilos.contenedor}>
        <TouchableOpacity
          style={estilos.fondo}
          onPress={onClose}
          activeOpacity={1}
        />
        
        <View style={estilos.modal}>
          <TouchableOpacity
            style={estilos.botonCerrar}
            onPress={onClose}
          >
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>

          {foto_url ? (
            <Image
              source={{ uri: foto_url }}
              style={estilos.foto}
              resizeMode="contain"
            />
          ) : (
            <View style={estilos.fotoVacia}>
              <Ionicons name="person" size={80} color="#d1d5db" />
            </View>
          )}

          <Text style={estilos.nombre}>{nombre}</Text>
        </View>
      </View>
    </Modal>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fondo: {
    ...StyleSheet.absoluteFillObject,
  },
  modal: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: '#1f2937',
    borderRadius: moderateScale(16),
    alignItems: 'center',
    paddingVertical: moderateScale(20),
    paddingHorizontal: moderateScale(16),
  },
  botonCerrar: {
    position: 'absolute',
    top: moderateScale(12),
    right: moderateScale(12),
    zIndex: 10,
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  foto: {
    width: '100%',
    height: moderateScale(400),
    borderRadius: moderateScale(12),
    marginTop: moderateScale(20),
  },
  fotoVacia: {
    width: '100%',
    height: moderateScale(400),
    borderRadius: moderateScale(12),
    backgroundColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  nombre: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginTop: moderateScale(16),
    textAlign: 'center',
  },
});
