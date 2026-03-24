import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const SelectorDeslizable = ({
  titulo,
  items,
  seleccionado,
  onSeleccionar,
  placeholder = 'Seleccionar...',
  icono = 'chevron-down',
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const itemSeleccionado = items.find((item) => item.id === seleccionado);
  const textoMostrado = itemSeleccionado ? itemSeleccionado.nombre : placeholder;

  return (
    <>
      <View style={estilos.contenedor}>
        <Text style={estilos.etiqueta}>{titulo}</Text>
        <TouchableOpacity
          style={estilos.botonSelector}
          onPress={() => setModalVisible(true)}
        >
          <View style={estilos.contenidoBoton}>
            <Text
              style={[
                estilos.textoSelector,
                !itemSeleccionado && estilos.textoPlaceholder,
              ]}
            >
              {textoMostrado}
            </Text>
            <Ionicons name={icono} size={20} color="#10b981" />
          </View>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={estilos.modalContenedor}>
          <View style={estilos.modal}>
            <View style={estilos.modalEncabezado}>
              <Text style={estilos.modalTitulo}>{titulo}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={items}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    estilos.itemOpcion,
                    seleccionado === item.id && estilos.itemSeleccionado,
                  ]}
                  onPress={() => {
                    onSeleccionar(item.id);
                    setModalVisible(false);
                  }}
                >
                  <View style={estilos.itemContenido}>
                    <View
                      style={[
                        estilos.checkbox,
                        seleccionado === item.id && estilos.checkboxActivo,
                      ]}
                    >
                      {seleccionado === item.id && (
                        <Ionicons name="checkmark" size={16} color="#fff" />
                      )}
                    </View>
                    <View style={estilos.infoItem}>
                      <Text
                        style={[
                          estilos.nombreItem,
                          seleccionado === item.id && estilos.nombreItemActivo,
                        ]}
                      >
                        {item.nombre}
                      </Text>
                      {item.subtitulo && (
                        <Text
                          style={[
                            estilos.subtituloItem,
                            seleccionado === item.id && estilos.subtituloItemActivo,
                          ]}
                        >
                          {item.subtitulo}
                        </Text>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              )}
              scrollEnabled={true}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: 16,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  botonSelector: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  contenidoBoton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textoSelector: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1f2937',
    flex: 1,
  },
  textoPlaceholder: {
    color: '#9ca3af',
    fontWeight: '500',
  },
  modalContenedor: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingTop: 0,
  },
  modalEncabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  itemOpcion: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f9fafb',
  },
  itemSeleccionado: {
    backgroundColor: '#ecfdf5',
  },
  itemContenido: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxActivo: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  infoItem: {
    flex: 1,
  },
  nombreItem: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  nombreItemActivo: {
    color: '#065f46',
  },
  subtituloItem: {
    fontSize: 13,
    color: '#9ca3af',
    marginTop: 2,
  },
  subtituloItemActivo: {
    color: '#10b981',
  },
});
