import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Alert,
  TouchableOpacity,
  Image,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMototaxis } from '../../hooks/useMototaxis';
import { Boton } from '../Boton';
import { Cargando } from '../Cargando';
import { Alerta } from '../Alerta';
import { Encabezado } from '../Encabezado';
import { ModalRegistroMototaxi } from './ModalRegistroMototaxi';
import { ModalFotoMototaxi } from './ModalFotoMototaxi';

export const Mototaxis = () => {
  const { mototaxis, cargando, error, cargarMototaxis, guardarMototaxi, actualizarItem, eliminarItem } = useMototaxis();
  const [modalVisible, setModalVisible] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [mototaxiEdicion, setMototaxiEdicion] = useState(null);
  const [modalFotoVisible, setModalFotoVisible] = useState(false);
  const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
  const [refrescando, setRefrescando] = useState(false);

  useEffect(() => {
    cargarMototaxis();
  }, []);

  const manejarRefrescar = async () => {
    setRefrescando(true);
    await cargarMototaxis();
    setRefrescando(false);
  };

  const manejarGuardar = async (placa, modelo, estado, foto_url = null, foto_public_id = null) => {
    let resultado;

    if (mototaxiEdicion) {
      resultado = await actualizarItem(mototaxiEdicion.id, placa, modelo, estado, foto_url, foto_public_id);
    } else {
      resultado = await guardarMototaxi(placa, modelo, estado, foto_url, foto_public_id);
    }

    if (resultado.exito) {
      setAlerta({
        tipo: 'exito',
        mensaje: mototaxiEdicion ? 'Mototaxi actualizado' : 'Mototaxi registrado',
      });
      setModalVisible(false);
      setMototaxiEdicion(null);
    } else {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarEditar = (mototaxi) => {
    setMototaxiEdicion(mototaxi);
    setModalVisible(true);
  };

  const manejarVerFoto = (foto_url, placa) => {
    setFotoSeleccionada({ foto_url, placa });
    setModalFotoVisible(true);
  };

  const manejarEliminar = (id) => {
    Alert.alert(
      'Eliminar Mototaxi',
      '¿Estás seguro de que deseas eliminar este mototaxi?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Eliminar',
          onPress: async () => {
            const resultado = await eliminarItem(id);
            if (resultado.exito) {
              setAlerta({ tipo: 'exito', mensaje: 'Mototaxi eliminado' });
            } else {
              setAlerta({ tipo: 'error', mensaje: resultado.error });
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const getColorEstado = (estado) => {
    if (estado === 'activo') return '#10b981';
    if (estado === 'mantenimiento') return '#f59e0b';
    return '#9ca3af';
  };

  if (cargando && mototaxis.length === 0) {
    return <Cargando mensaje="Cargando mototaxis..." />;
  }

  return (
    <View style={estilos.contenedor}>
      {alerta && (
        <Alerta
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          visible={!!alerta}
          duracion={3000}
        />
      )}

      <Encabezado
        titulo="Mototaxis"
        subtitulo={`${mototaxis.length} registrados`}
        icono="bicycle"
        accion={() => {
          setMototaxiEdicion(null);
          setModalVisible(true);
        }}
      />

      <ScrollView 
        contentContainerStyle={estilos.scroll}
        refreshControl={
          <RefreshControl
            refreshing={refrescando}
            onRefresh={manejarRefrescar}
            tintColor="#10b981"
            colors={['#10b981']}
          />
        }
      >
        {mototaxis.length === 0 ? (
          <View style={estilos.vacio}>
            <Text style={estilos.iconoVacio}>🏍️</Text>
            <Text style={estilos.textoVacio}>No hay mototaxis</Text>
            <Text style={estilos.textoVacioSecundario}>Agrega tu primera mototaxi para comenzar</Text>
          </View>
        ) : (
          <FlatList
            data={mototaxis}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            numColumns={1}
            renderItem={({ item }) => (
              <View style={estilos.tarjetaCompacta}>
                {item.foto_url && (
                  <TouchableOpacity
                    onPress={() => manejarVerFoto(item.foto_url, item.placa)}
                    activeOpacity={0.7}
                  >
                    <Image
                      source={{ uri: item.foto_url }}
                      style={estilos.fotoMototaxi}
                    />
                  </TouchableOpacity>
                )}
                <View style={estilos.encabezadoTarjeta}>
                  <View style={estilos.infoTarjeta}>
                    <Text style={estilos.placaTarjeta}>{item.placa}</Text>
                    <Text style={estilos.modeloTarjeta}>{item.modelo}</Text>
                  </View>
                  <View
                    style={[
                      estilos.badgeEstado,
                      { backgroundColor: getColorEstado(item.estado) + '20', borderColor: getColorEstado(item.estado) },
                    ]}
                  >
                    <View
                      style={[
                        estilos.puntoBadge,
                        { backgroundColor: getColorEstado(item.estado) },
                      ]}
                    />
                    <Text
                      style={[
                        estilos.textoBadge,
                        { color: getColorEstado(item.estado) },
                      ]}
                    >
                      {item.estado === 'activo' ? '✓ Activo' : '🔧 Mantenimiento'}
                    </Text>
                  </View>
                </View>

                <View style={estilos.accionesTarjeta}>
                  <TouchableOpacity
                    style={estilos.botonIcono}
                    onPress={() => manejarEditar(item)}
                  >
                    <Ionicons name="pencil" size={18} color="#10b981" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={estilos.botonIcono}
                    onPress={() => manejarEliminar(item.id)}
                  >
                    <Ionicons name="trash" size={18} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </ScrollView>

      <ModalRegistroMototaxi
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setMototaxiEdicion(null);
        }}
        onGuardar={manejarGuardar}
        mototaxi={mototaxiEdicion}
      />

      <ModalFotoMototaxi
        visible={modalFotoVisible}
        onClose={() => setModalFotoVisible(false)}
        foto_url={fotoSeleccionada?.foto_url}
        placa={fotoSeleccionada?.placa}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scroll: {
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  vacio: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  iconoVacio: {
    fontSize: 80,
    marginBottom: 16,
  },
  textoVacio: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  textoVacioSecundario: {
    fontSize: 14,
    color: '#9ca3af',
  },
  tarjetaCompacta: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  fotoMototaxi: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#f3f4f6',
  },
  encabezadoTarjeta: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 0,
  },
  infoTarjeta: {
    flex: 1,
  },
  placaTarjeta: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2937',
  },
  modeloTarjeta: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 2,
  },
  badgeEstado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  puntoBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  textoBadge: {
    fontSize: 11,
    fontWeight: '600',
  },
  accionesTarjeta: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 12,
  },
  botonIcono: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
});
