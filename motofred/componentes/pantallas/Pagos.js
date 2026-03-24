import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Alert,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePagos } from '../../hooks/usePagos';
import { useConductores } from '../../hooks/useConductores';
import { Boton } from '../Boton';
import { Cargando } from '../Cargando';
import { Alerta } from '../Alerta';
import { Encabezado } from '../Encabezado';
import { formatearMoneda, formatearFechaCorta, formatearHora24, formatearHora12, obtenerFechaHoy, calcularTotal } from '../../utils/formato';
import { ModalRegistroPago } from './ModalRegistroPago';
import { ModalPagosDia } from './ModalPagosDia';
import { FONT_SIZES, SPACING, ICON_SIZES, moderateScale } from '../../utils/responsive';

export const Pagos = () => {
  const { pagos, cargando, error, cargarPagosDia, guardarPago, marcarPagado, eliminarPagoItem } = usePagos();
  const { conductores, cargarConductores } = useConductores();
  const [modalVisible, setModalVisible] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(obtenerFechaHoy());
  const [modalPagosVisible, setModalPagosVisible] = useState(false);
  const [conductorSeleccionado, setConductorSeleccionado] = useState(null);
  const [refrescando, setRefrescando] = useState(false);

  useEffect(() => {
    console.log('📋 Pagos: Cargando conductores...');
    cargarConductores();
    cargarPagosDia(fechaSeleccionada);
  }, []);

  useEffect(() => {
    cargarPagosDia(fechaSeleccionada);
  }, [fechaSeleccionada]);

  const manejarRefrescar = async () => {
    setRefrescando(true);
    await cargarPagosDia(fechaSeleccionada);
    await cargarConductores();
    setRefrescando(false);
  };

  const manejarGuardarPago = async (conductor_id, monto, metodo_pago) => {
    const resultado = await guardarPago(conductor_id, monto, fechaSeleccionada, metodo_pago);
    if (resultado.exito) {
      setAlerta({ tipo: 'exito', mensaje: 'Pago registrado correctamente' });
      setModalVisible(false);
    } else {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarVerPagosConductor = (conductor) => {
    setConductorSeleccionado(conductor);
    setModalPagosVisible(true);
  };

  const manejarPagoEliminado = () => {
    cargarPagosDia(fechaSeleccionada);
  };

  // Agrupar pagos por conductor
  const pagosPorConductor = conductores.map(conductor => {
    const pagosConductor = pagos.filter(p => p.conductor_id === conductor.id);
    return {
      ...conductor,
      pagos: pagosConductor,
      totalMonto: pagosConductor.reduce((sum, p) => sum + parseFloat(p.monto || 0), 0),
    };
  }).filter(c => c.pagos.length > 0);

  const manejarMarcarPagado = (id) => {
    Alert.alert(
      'Confirmar Pago',
      '¿Marcar este pago como pagado?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Confirmar',
          onPress: async () => {
            const resultado = await marcarPagado(id, fechaSeleccionada);
            if (resultado.exito) {
              setAlerta({ tipo: 'exito', mensaje: 'Pago marcado como pagado' });
            } else {
              setAlerta({ tipo: 'error', mensaje: resultado.error });
            }
          },
        },
      ]
    );
  };

  const manejarEliminar = (id) => {
    Alert.alert(
      'Eliminar Pago',
      '¿Estás seguro de que deseas eliminar este pago?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Eliminar',
          onPress: async () => {
            const resultado = await eliminarPagoItem(id, fechaSeleccionada);
            if (resultado.exito) {
              setAlerta({ tipo: 'exito', mensaje: 'Pago eliminado' });
            } else {
              setAlerta({ tipo: 'error', mensaje: resultado.error });
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const totalPagado = calcularTotal(pagos.filter((p) => p.estado === 'pagado'));
  const totalPendiente = calcularTotal(pagos.filter((p) => p.estado === 'pendiente'));
  const totalGeneral = totalPagado + totalPendiente;

  if (cargando && pagos.length === 0) {
    return <Cargando mensaje="Cargando pagos..." />;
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
        titulo="Pagos"
        subtitulo={formatearFechaCorta(fechaSeleccionada)}
        icono="cash"
        accion={() => setModalVisible(true)}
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
        <View style={estilos.resumenContenedor}>
          <View style={estilos.tarjetaResumen}>
            <View style={estilos.iconoResumen}>
              <Ionicons name="checkmark-circle" size={24} color="#10b981" />
            </View>
            <Text style={estilos.labelResumen}>Pagado</Text>
            <Text style={[estilos.montoResumen, { color: '#10b981' }]}>
              {formatearMoneda(totalPagado)}
            </Text>
          </View>

          <View style={estilos.tarjetaResumen}>
            <View style={estilos.iconoResumen}>
              <Ionicons name="clock" size={24} color="#ef4444" />
            </View>
            <Text style={estilos.labelResumen}>Pendiente</Text>
            <Text style={[estilos.montoResumen, { color: '#ef4444' }]}>
              {formatearMoneda(totalPendiente)}
            </Text>
          </View>

          <View style={[estilos.tarjetaResumen, estilos.tarjetaTotal]}>
            <View style={estilos.iconoResumen}>
              <Ionicons name="wallet" size={24} color="#1f2937" />
            </View>
            <Text style={estilos.labelResumen}>Total</Text>
            <Text style={[estilos.montoResumen, { color: '#1f2937' }]}>
              {formatearMoneda(totalGeneral)}
            </Text>
          </View>
        </View>

        {pagos.length === 0 ? (
          <View style={estilos.vacio}>
            <Text style={estilos.iconoVacio}>💰</Text>
            <Text style={estilos.textoVacio}>No hay pagos registrados</Text>
            <Text style={estilos.textoVacioSecundario}>Registra tu primer pago del día</Text>
          </View>
        ) : (
          <FlatList
            data={pagosPorConductor}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={estilos.tarjetaPago}
                onPress={() => manejarVerPagosConductor(item)}
              >
                <View style={estilos.infoPago}>
                  <View style={estilos.nombreEstado}>
                    <Text style={estilos.nombreConductor}>
                      {item.nombre}
                    </Text>
                    <View style={estilos.badgeContador}>
                      <Text style={estilos.textoContador}>
                        {item.pagos.length} pago{item.pagos.length !== 1 ? 's' : ''}
                      </Text>
                    </View>
                  </View>
                  <Text style={estilos.montoPago}>{formatearMoneda(item.totalMonto)}</Text>
                  <View style={estilos.detallesPago}>
                    <Text style={estilos.detallePago}>📱 {item.telefono}</Text>
                  </View>
                </View>

                <View style={estilos.accionesPago}>
                  <Ionicons name="chevron-forward" size={20} color="#10b981" />
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </ScrollView>

      <ModalRegistroPago
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onGuardar={manejarGuardarPago}
        conductores={conductores}
      />

      <ModalPagosDia
        visible={modalPagosVisible}
        onClose={() => setModalPagosVisible(false)}
        conductor={conductorSeleccionado}
        pagos={pagos}
        onPagoEliminado={manejarPagoEliminado}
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
  resumenContenedor: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
    flexWrap: 'wrap',
  },
  tarjetaResumen: {
    flex: 1,
    minWidth: moderateScale(85),
    backgroundColor: '#fff',
    borderRadius: moderateScale(10),
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  tarjetaTotal: {
    backgroundColor: '#f3f4f6',
  },
  iconoResumen: {
    marginBottom: SPACING.xs,
  },
  labelResumen: {
    fontSize: FONT_SIZES.xs,
    color: '#6b7280',
    marginBottom: SPACING.xs,
    fontWeight: '600',
  },
  montoResumen: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
  },
  vacio: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(60),
  },
  iconoVacio: {
    fontSize: moderateScale(60),
    marginBottom: SPACING.md,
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
  tarjetaPago: {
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
  infoPago: {
    flex: 1,
  },
  nombreEstado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  nombreConductor: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    color: '#1f2937',
    flex: 1,
  },
  badgeEstado: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: moderateScale(6),
    borderWidth: 1,
  },
  badgeContador: {
    backgroundColor: '#10b98120',
    borderColor: '#10b981',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: moderateScale(6),
    borderWidth: 1,
  },
  textoContador: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: '#10b981',
  },
  textoEstado: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  montoPago: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#1f2937',
  },
  detallesPago: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.xs,
  },
  detallePago: {
    fontSize: FONT_SIZES.xs,
    color: '#6b7280',
    fontWeight: '500',
  },
  accionesPago: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginLeft: SPACING.md,
  },
  botonAccionPago: {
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
