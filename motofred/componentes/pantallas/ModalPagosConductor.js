import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { obtenerPagosConductor } from '../../servicios/pagos';
import { formatearMoneda, formatearFechaCorta, formatearHora24 } from '../../utils/formato';
import { FONT_SIZES, SPACING, moderateScale } from '../../utils/responsive';

export const ModalPagosConductor = ({ visible, onClose, conductor }) => {
  const [pagos, setPagos] = useState([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (visible && conductor) {
      cargarPagos();
    }
  }, [visible, conductor]);

  const cargarPagos = async () => {
    setCargando(true);
    const resultado = await obtenerPagosConductor(conductor.id);
    if (resultado.exito) {
      setPagos(resultado.datos);
    }
    setCargando(false);
  };

  const totalPagado = pagos
    .filter(p => p.estado === 'pagado')
    .reduce((sum, p) => sum + parseFloat(p.monto || 0), 0);

  const totalPendiente = pagos
    .filter(p => p.estado === 'pendiente')
    .reduce((sum, p) => sum + parseFloat(p.monto || 0), 0);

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
            {pagos.length === 0 ? (
              <View style={estilos.vacio}>
                <Text style={estilos.iconoVacio}>💰</Text>
                <Text style={estilos.textoVacio}>Sin pagos registrados</Text>
              </View>
            ) : (
              <FlatList
                data={pagos}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View style={estilos.tarjetaPago}>
                    <View style={estilos.infoPago}>
                      <View style={estilos.fechaHora}>
                        <Text style={estilos.fecha}>📅 {formatearFechaCorta(item.fecha)}</Text>
                        <Text style={estilos.hora}>🕐 {formatearHora24(item.hora)}</Text>
                      </View>
                      <Text style={estilos.monto}>{formatearMoneda(item.monto)}</Text>
                      <View style={estilos.metodoEstado}>
                        <Text style={estilos.metodo}>
                          {item.metodo_pago === 'efectivo' ? '💵 Efectivo' : '📱 Yape'}
                        </Text>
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
                    </View>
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
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoPago: {
    gap: SPACING.sm,
  },
  fechaHora: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  fecha: {
    fontSize: FONT_SIZES.sm,
    color: '#6b7280',
    fontWeight: '500',
  },
  hora: {
    fontSize: FONT_SIZES.sm,
    color: '#6b7280',
    fontWeight: '500',
  },
  monto: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: '#1f2937',
  },
  metodoEstado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  metodo: {
    fontSize: FONT_SIZES.sm,
    color: '#6b7280',
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: moderateScale(6),
    borderWidth: 1,
  },
  textoEstado: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
});
