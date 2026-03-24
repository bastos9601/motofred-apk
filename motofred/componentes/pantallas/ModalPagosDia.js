import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatearMoneda, formatearHora24, formatearFechaCorta } from '../../utils/formato';
import { eliminarPago } from '../../servicios/pagos';
import { FONT_SIZES, SPACING, moderateScale } from '../../utils/responsive';

export const ModalPagosDia = ({ visible, onClose, conductor, pagos, onPagoEliminado }) => {
  const [pagosConductor, setPagosConductor] = useState([]);

  useEffect(() => {
    if (visible && conductor) {
      const pagosFiltered = pagos.filter(p => p.conductor_id === conductor.id);
      setPagosConductor(pagosFiltered);
    }
  }, [visible, conductor, pagos]);

  const totalPagado = pagosConductor
    .filter(p => p.estado === 'pagado')
    .reduce((sum, p) => sum + parseFloat(p.monto || 0), 0);

  const totalPendiente = pagosConductor
    .filter(p => p.estado === 'pendiente')
    .reduce((sum, p) => sum + parseFloat(p.monto || 0), 0);

  const manejarEliminar = (id) => {
    Alert.alert(
      'Eliminar Pago',
      '¿Estás seguro de que deseas eliminar este pago?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Eliminar',
          onPress: async () => {
            const resultado = await eliminarPago(id);
            if (resultado.exito) {
              onPagoEliminado();
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={estilos.contenedor}>
        <View style={estilos.modal}>
          <View style={estilos.encabezado}>
            <View>
              <Text style={estilos.titulo}>{conductor?.nombre}</Text>
              <Text style={estilos.subtitulo}>{conductor?.telefono}</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <Text style={estilos.cerrar}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={estilos.resumenContenedor}>
            <View style={estilos.tarjetaResumen}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
              <Text style={estilos.labelResumen}>Pagado</Text>
              <Text style={[estilos.montoResumen, { color: '#10b981' }]}>
                {formatearMoneda(totalPagado)}
              </Text>
            </View>

            <View style={estilos.tarjetaResumen}>
              <Ionicons name="clock" size={20} color="#ef4444" />
              <Text style={estilos.labelResumen}>Pendiente</Text>
              <Text style={[estilos.montoResumen, { color: '#ef4444' }]}>
                {formatearMoneda(totalPendiente)}
              </Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={estilos.scroll}>
            {pagosConductor.length === 0 ? (
              <View style={estilos.vacio}>
                <Text style={estilos.iconoVacio}>💰</Text>
                <Text style={estilos.textoVacio}>Sin pagos registrados</Text>
              </View>
            ) : (
              <FlatList
                data={pagosConductor}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View style={estilos.tarjetaPago}>
                    <View style={estilos.infoPago}>
                      <View style={estilos.horaMetodo}>
                        <Text style={estilos.hora}>📅 {formatearFechaCorta(item.fecha)}</Text>
                        <Text style={estilos.hora}>🕐 {formatearHora24(item.hora)}</Text>
                        <Text style={estilos.metodo}>
                          {item.metodo_pago === 'efectivo' ? '💵 Efectivo' : '📱 Yape'}
                        </Text>
                      </View>
                      <Text style={estilos.monto}>{formatearMoneda(item.monto)}</Text>
                      <View
                        style={[
                          estilos.badge,
                          {
                            backgroundColor:
                              item.estado === 'pagado' ? '#10b98120' : '#ef444420',
                            borderColor: item.estado === 'pagado' ? '#10b981' : '#ef4444',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            estilos.textoEstado,
                            {
                              color: item.estado === 'pagado' ? '#10b981' : '#ef4444',
                            },
                          ]}
                        >
                          {item.estado === 'pagado' ? '✓ Pagado' : '⏳ Pendiente'}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={estilos.botonEliminar}
                      onPress={() => manejarEliminar(item.id)}
                    >
                      <Ionicons name="trash" size={18} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                )}
              />
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    maxHeight: '90%',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  titulo: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: '#1f2937',
  },
  subtitulo: {
    fontSize: FONT_SIZES.sm,
    color: '#6b7280',
    marginTop: SPACING.xs,
  },
  cerrar: {
    fontSize: moderateScale(24),
    color: '#6b7280',
  },
  resumenContenedor: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: '#f9fafb',
  },
  tarjetaResumen: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  labelResumen: {
    fontSize: FONT_SIZES.xs,
    color: '#6b7280',
    marginTop: SPACING.xs,
    fontWeight: '600',
  },
  montoResumen: {
    fontSize: FONT_SIZES.base,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  scroll: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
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
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#1f2937',
  },
  tarjetaPago: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoPago: {
    flex: 1,
    gap: SPACING.sm,
  },
  horaMetodo: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  hora: {
    fontSize: FONT_SIZES.sm,
    color: '#6b7280',
    fontWeight: '500',
  },
  metodo: {
    fontSize: FONT_SIZES.sm,
    color: '#6b7280',
    fontWeight: '500',
  },
  monto: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#1f2937',
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: moderateScale(6),
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  textoEstado: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  botonEliminar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(8),
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginLeft: SPACING.md,
  },
});
