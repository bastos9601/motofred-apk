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
import { useConductores } from '../../hooks/useConductores';
import { useMototaxis } from '../../hooks/useMototaxis';
import { Tarjeta } from '../Tarjeta';
import { Boton } from '../Boton';
import { Cargando } from '../Cargando';
import { Alerta } from '../Alerta';
import { Encabezado } from '../Encabezado';
import { ModalRegistroConductor } from './ModalRegistroConductor';
import { ModalPagosConductor } from './ModalPagosConductor';
import { ModalFotoConductor } from './ModalFotoConductor';
import { realizarLlamada, enviarWhatsApp } from '../../servicios/comunicacion';
import { FONT_SIZES, SPACING, ICON_SIZES, moderateScale } from '../../utils/responsive';

export const Conductores = () => {
  const { conductores, deudores, cargando, error, cargarConductores, validarDeudores, guardarConductor, actualizarItem, eliminarItem } = useConductores();
  const { mototaxis, cargarMototaxis } = useMototaxis();
  const [modalVisible, setModalVisible] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [conductorEdicion, setConductorEdicion] = useState(null);
  const [mostrarDeudores, setMostrarDeudores] = useState(false);
  const [modalPagosVisible, setModalPagosVisible] = useState(false);
  const [conductorSeleccionado, setConductorSeleccionado] = useState(null);
  const [modalFotoVisible, setModalFotoVisible] = useState(false);
  const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
  const [refrescando, setRefrescando] = useState(false);

  useEffect(() => {
    cargarConductores();
    cargarMototaxis();
  }, []);

  const manejarRefrescar = async () => {
    setRefrescando(true);
    await cargarConductores();
    await cargarMototaxis();
    setRefrescando(false);
  };

  const manejarGuardar = async (nombre, dni, telefono, mototaxi_id, foto_url, foto_public_id) => {
    let resultado;

    if (conductorEdicion) {
      resultado = await actualizarItem(conductorEdicion.id, nombre, dni, telefono, mototaxi_id, foto_url, foto_public_id, cargarMototaxis);
    } else {
      resultado = await guardarConductor(nombre, dni, telefono, mototaxi_id, foto_url, foto_public_id, cargarMototaxis);
    }

    if (resultado.exito) {
      setAlerta({
        tipo: 'exito',
        mensaje: conductorEdicion ? 'Conductor actualizado' : 'Conductor registrado',
      });
      setModalVisible(false);
      setConductorEdicion(null);
    } else {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarEditar = (conductor) => {
    setConductorEdicion(conductor);
    setModalVisible(true);
  };

  const manejarEliminar = (id) => {
    Alert.alert(
      'Eliminar Conductor',
      '¿Estás seguro de que deseas eliminar este conductor?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Eliminar',
          onPress: async () => {
            const resultado = await eliminarItem(id);
            if (resultado.exito) {
              setAlerta({ tipo: 'exito', mensaje: 'Conductor eliminado' });
            } else {
              setAlerta({ tipo: 'error', mensaje: resultado.error });
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const manejarLlamada = async (telefono, nombre) => {
    const resultado = await realizarLlamada(telefono);
    if (!resultado.exito) {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarWhatsApp = async (telefono, nombre) => {
    const resultado = await enviarWhatsApp(telefono, `Hola ${nombre}, te contacto desde MotoFred`);
    if (!resultado.exito) {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarVerPagos = (conductor) => {
    setConductorSeleccionado(conductor);
    setModalPagosVisible(true);
  };

  const manejarVerFoto = (foto_url, nombre) => {
    setFotoSeleccionada({ foto_url, nombre });
    setModalFotoVisible(true);
  };

  if (cargando && conductores.length === 0) {
    return <Cargando mensaje="Cargando conductores..." />;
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
        titulo="Conductores"
        subtitulo={`${conductores.length} registrados${deudores.length > 0 ? ` • ${deudores.length} deudores` : ''}`}
        icono="people"
        accion={() => {
          setConductorEdicion(null);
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
        {deudores.length > 0 && (
          <TouchableOpacity
            style={estilos.alertaDeudores}
            onPress={() => setMostrarDeudores(!mostrarDeudores)}
          >
            <View style={estilos.iconoAlerta}>
              <Ionicons name="warning" size={20} color="#ef4444" />
            </View>
            <View style={estilos.textoAlerta}>
              <Text style={estilos.tituloAlerta}>⚠️ {deudores.length} Conductor(es) en deuda</Text>
              <Text style={estilos.subtituloAlerta}>Toca para ver detalles</Text>
            </View>
          </TouchableOpacity>
        )}

        {mostrarDeudores && deudores.length > 0 && (
          <View style={estilos.listaDeudores}>
            <Text style={estilos.tituloDeudores}>Conductores Deudores</Text>
            {deudores.map((deudor) => (
              <View key={deudor.id} style={estilos.itemDeudor}>
                <View style={estilos.infoDeudor}>
                  <Text style={estilos.nombreDeudor}>{deudor.nombre}</Text>
                  <Text style={estilos.detalleDeudor}>
                    {deudor.dias_sin_pagar} día(s) sin pagar
                  </Text>
                  {deudor.mototaxis && (
                    <Text style={estilos.detalleDeudor}>
                      Mototaxi: {deudor.mototaxis.placa}
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {conductores.length === 0 ? (
          <View style={estilos.vacio}>
            <Text style={estilos.iconoVacio}>👥</Text>
            <Text style={estilos.textoVacio}>No hay conductores</Text>
            <Text style={estilos.textoVacioSecundario}>Agrega tu primer conductor para comenzar</Text>
          </View>
        ) : (
          <FlatList
            data={mostrarDeudores ? deudores : conductores}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[estilos.tarjetaConductor, item.es_deudor && estilos.tarjetaDeudor]}
                onPress={() => manejarVerPagos(item)}
              >
                <TouchableOpacity
                  onPress={() => manejarVerFoto(item.foto_url, item.nombre)}
                  activeOpacity={0.7}
                >
                  {item.foto_url && (
                    <Image
                      source={{ uri: item.foto_url }}
                      style={estilos.fotoConductor}
                    />
                  )}
                </TouchableOpacity>
                <View style={estilos.infoConductor}>
                  <View style={estilos.nombreEstadoRow}>
                    <Text style={estilos.nombreConductor}>{item.nombre}</Text>
                    {item.es_deudor && (
                      <View style={estilos.badgeDeudor}>
                        <Text style={estilos.textoDeudor}>⚠️ Deudor</Text>
                      </View>
                    )}
                  </View>
                  <View style={estilos.detalleRow}>
                    <Ionicons name="call" size={ICON_SIZES.sm} color="#6b7280" />
                    <Text style={estilos.telefonoConductor}>{item.telefono}</Text>
                  </View>
                  {item.dni && (
                    <View style={estilos.detalleRow}>
                      <Ionicons name="card" size={ICON_SIZES.sm} color="#6b7280" />
                      <Text style={estilos.telefonoConductor}>: {item.dni}</Text>
                    </View>
                  )}
                  {item.mototaxis && (
                    <View style={estilos.detalleRow}>
                      <Ionicons name="bicycle" size={ICON_SIZES.sm} color="#6b7280" />
                      <Text style={estilos.mototaxiConductor}>{item.mototaxis.placa} • {item.mototaxis.modelo}</Text>
                    </View>
                  )}
                  {item.es_deudor && (
                    <View style={estilos.detalleRow}>
                      <Ionicons name="calendar" size={ICON_SIZES.sm} color="#ef4444" />
                      <Text style={[estilos.telefonoConductor, { color: '#ef4444' }]}>
                        {item.dias_sin_pagar} día(s) sin pagar
                      </Text>
                    </View>
                  )}
                </View>

                <View style={estilos.accionesComunicacion}>
                  <TouchableOpacity
                    style={estilos.botonComunicacion}
                    onPress={() => manejarLlamada(item.telefono, item.nombre)}
                  >
                    <Ionicons name="call" size={ICON_SIZES.sm} color="#10b981" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={estilos.botonComunicacion}
                    onPress={() => manejarWhatsApp(item.telefono, item.nombre)}
                  >
                    <Ionicons name="logo-whatsapp" size={ICON_SIZES.sm} color="#25d366" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={estilos.botonComunicacion}
                    onPress={() => manejarEditar(item)}
                  >
                    <Ionicons name="pencil" size={ICON_SIZES.sm} color="#6b7280" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={estilos.botonComunicacion}
                    onPress={() => manejarEliminar(item.id)}
                  >
                    <Ionicons name="trash" size={ICON_SIZES.sm} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </ScrollView>

      <ModalRegistroConductor
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setConductorEdicion(null);
        }}
        onGuardar={manejarGuardar}
        mototaxis={mototaxis}
        conductor={conductorEdicion}
      />

      <ModalPagosConductor
        visible={modalPagosVisible}
        onClose={() => setModalPagosVisible(false)}
        conductor={conductorSeleccionado}
      />

      <ModalFotoConductor
        visible={modalFotoVisible}
        onClose={() => setModalFotoVisible(false)}
        foto_url={fotoSeleccionada?.foto_url}
        nombre={fotoSeleccionada?.nombre}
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
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  alertaDeudores: {
    backgroundColor: '#fef2f2',
    borderRadius: moderateScale(12),
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  iconoAlerta: {
    marginRight: SPACING.md,
  },
  textoAlerta: {
    flex: 1,
  },
  tituloAlerta: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    color: '#991b1b',
    marginBottom: SPACING.xs,
  },
  subtituloAlerta: {
    fontSize: FONT_SIZES.sm,
    color: '#dc2626',
  },
  listaDeudores: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  tituloDeudores: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    color: '#991b1b',
    marginBottom: SPACING.md,
  },
  itemDeudor: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  infoDeudor: {
    flex: 1,
  },
  nombreDeudor: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: SPACING.xs,
  },
  detalleDeudor: {
    fontSize: FONT_SIZES.xs,
    color: '#ef4444',
    fontWeight: '500',
  },
  vacio: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(80),
  },
  iconoVacio: {
    fontSize: moderateScale(80),
    marginBottom: SPACING.lg,
  },
  textoVacio: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: SPACING.sm,
  },
  textoVacioSecundario: {
    fontSize: FONT_SIZES.base,
    color: '#9ca3af',
  },
  tarjetaConductor: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  fotoConductor: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(8),
    marginRight: SPACING.md,
    backgroundColor: '#f3f4f6',
  },
  tarjetaDeudor: {
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  infoConductor: {
    flex: 1,
  },
  nombreEstadoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  nombreConductor: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    color: '#1f2937',
  },
  badgeDeudor: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: moderateScale(6),
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  textoDeudor: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: '#991b1b',
  },
  detalleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  telefonoConductor: {
    fontSize: FONT_SIZES.xs,
    color: '#6b7280',
    fontWeight: '500',
  },
  mototaxiConductor: {
    fontSize: FONT_SIZES.xs,
    color: '#6b7280',
    fontWeight: '500',
  },
  accionesComunicacion: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginLeft: SPACING.md,
  },
  botonComunicacion: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(8),
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
});
