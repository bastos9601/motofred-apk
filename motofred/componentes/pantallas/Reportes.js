import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePagos } from '../../hooks/usePagos';
import { useTema } from '../../hooks/useTema';
import { Cargando } from '../Cargando';
import { Alerta } from '../Alerta';
import { Encabezado } from '../Encabezado';
import { GraficoBarras } from '../GraficoBarras';
import { compartirReporte } from '../../servicios/exportar';
import { ModalPagosDia } from './ModalPagosDia';
import { supabase } from '../../servicios/supabase';
import { formatearMoneda, formatearFechaCorta, formatearHora24, formatearHora12, obtenerFechaHoy, calcularTotal } from '../../utils/formato';

export const Reportes = ({ onSesionCerrada }) => {
  const { pagos, cargando, cargarDeudores, cargarPagosRango } = usePagos();
  const { colores } = useTema();
  const [tipoReporte, setTipoReporte] = useState('deudores');
  const [alerta, setAlerta] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [pagosFiltrados, setPagosFiltrados] = useState([]);
  const [selectorAbierto, setSelectorAbierto] = useState(false);
  const [modalPagosVisible, setModalPagosVisible] = useState(false);
  const [conductorSeleccionado, setConductorSeleccionado] = useState(null);
  const [refrescando, setRefrescando] = useState(false);

  useEffect(() => {
    cargarDeudores();
  }, []);

  useEffect(() => {
    filtrarPagos();
  }, [pagos, busqueda]);

  const manejarRefrescar = async () => {
    setRefrescando(true);
    await cargarDeudores();
    setRefrescando(false);
  };

  const filtrarPagos = () => {
    if (!busqueda.trim()) {
      setPagosFiltrados(pagos);
      return;
    }

    const busquedaLower = busqueda.toLowerCase();
    const filtrados = pagos.filter((pago) => {
      const nombre = pago.conductores?.nombre?.toLowerCase() || '';
      const fecha = formatearFechaCorta(pago.fecha).toLowerCase();
      
      return nombre.includes(busquedaLower) || fecha.includes(busquedaLower);
    });

    setPagosFiltrados(filtrados);
  };

  const manejarCambioReporte = async (tipo) => {
    setTipoReporte(tipo);
    setBusqueda('');

    if (tipo === 'deudores') {
      await cargarDeudores();
    } else if (tipo === 'hoy') {
      const hoy = obtenerFechaHoy();
      await cargarPagosRango(hoy, hoy);
    } else if (tipo === 'semana') {
      const hoy = new Date();
      const hace7Dias = new Date(hoy.getTime() - 7 * 24 * 60 * 60 * 1000);
      const fechaInicio = hace7Dias.toISOString().split('T')[0];
      const fechaFin = hoy.toISOString().split('T')[0];
      await cargarPagosRango(fechaInicio, fechaFin);
    } else if (tipo === 'mes') {
      const hoy = new Date();
      const hace30Dias = new Date(hoy.getTime() - 30 * 24 * 60 * 60 * 1000);
      const fechaInicio = hace30Dias.toISOString().split('T')[0];
      const fechaFin = hoy.toISOString().split('T')[0];
      await cargarPagosRango(fechaInicio, fechaFin);
    }
  };

  const manejarCompartirReporte = async () => {
    if (pagosFiltrados.length === 0) {
      setAlerta({ tipo: 'error', mensaje: 'No hay datos para compartir' });
      return;
    }

    const resultado = await compartirReporte(pagosFiltrados, `Reporte - ${tipoReporte}`);
    if (!resultado.exito) {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarCompartirPago = async (datos) => {
    // Si es un objeto con conductores y pagos (agrupado), usar los pagos
    const pagosACompartir = datos.pagos || [datos];
    const nombreConductor = datos.conductores?.nombre || datos.nombre || 'Conductor';
    
    const resultado = await compartirReporte(pagosACompartir, `Reporte - ${nombreConductor}`);
    if (!resultado.exito) {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }
  };

  const manejarVerPagosConductor = (conductor) => {
    setConductorSeleccionado(conductor);
    setModalPagosVisible(true);
  };

  const manejarCerrarSesion = async () => {
    try {
      await supabase.auth.signOut();
      onSesionCerrada();
    } catch (error) {
      setAlerta({ tipo: 'error', mensaje: 'Error al cerrar sesión' });
    }
  };

  // Agrupar pagos por conductor
  const pagosPorConductor = pagosFiltrados.reduce((acc, pago) => {
    const conductorId = pago.conductor_id;
    const conductorExistente = acc.find(c => c.id === conductorId);
    
    if (conductorExistente) {
      conductorExistente.pagos.push(pago);
      conductorExistente.totalMonto += parseFloat(pago.monto || 0);
    } else {
      acc.push({
        id: conductorId,
        nombre: pago.conductores?.nombre || 'Conductor',
        dni: pago.conductores?.dni || '',
        telefono: pago.conductores?.telefono || '',
        pagos: [pago],
        totalMonto: parseFloat(pago.monto || 0),
      });
    }
    
    return acc;
  }, []);

  if (cargando && pagos.length === 0) {
    return <Cargando mensaje="Cargando reportes..." />;
  }

  const totalPagado = calcularTotal(pagosFiltrados.filter((p) => p.estado === 'pagado'));
  const totalPendiente = calcularTotal(pagosFiltrados.filter((p) => p.estado === 'pendiente'));
  const totalGeneral = totalPagado + totalPendiente;

  return (
    <View style={[estilos.contenedor, { backgroundColor: colores.fondo }]}>
      {alerta && (
        <Alerta
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          visible={!!alerta}
          duracion={3000}
        />
      )}

      <Encabezado
        titulo="Reportes"
        subtitulo="Análisis de pagos"
        icono="bar-chart"
        accionCerrar={manejarCerrarSesion}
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
        <View style={estilos.selectorContenedor}>
          <TouchableOpacity
            style={[estilos.botonSelector, { backgroundColor: colores.fondoSecundario, borderColor: colores.borde }]}
            onPress={() => setSelectorAbierto(!selectorAbierto)}
          >
            <Ionicons name="filter" size={18} color="#10b981" />
            <Text style={[estilos.textoSelector, { color: colores.texto }]}>
              {tipoReporte === 'deudores' ? 'Deudores' : tipoReporte === 'hoy' ? 'Hoy' : tipoReporte === 'semana' ? 'Semana' : 'Mes'}
            </Text>
            <Ionicons name={selectorAbierto ? 'chevron-up' : 'chevron-down'} size={18} color="#6b7280" />
          </TouchableOpacity>

          {selectorAbierto && (
            <View style={[estilos.opcionesSelector, { backgroundColor: colores.fondoSecundario, borderColor: colores.borde }]}>
              {[
                { id: 'deudores', label: 'Deudores', icono: 'alert-circle' },
                { id: 'hoy', label: 'Hoy', icono: 'calendar' },
                { id: 'semana', label: 'Semana', icono: 'calendar' },
                { id: 'mes', label: 'Mes', icono: 'calendar' },
              ].map((filtro) => (
                <TouchableOpacity
                  key={filtro.id}
                  style={estilos.opcionFiltro}
                  onPress={() => {
                    manejarCambioReporte(filtro.id);
                    setSelectorAbierto(false);
                  }}
                >
                  <Ionicons
                    name={filtro.icono}
                    size={16}
                    color={tipoReporte === filtro.id ? '#10b981' : '#6b7280'}
                  />
                  <Text
                    style={[
                      estilos.textoOpcion,
                      tipoReporte === filtro.id && estilos.textoOpcionActivo,
                      { color: tipoReporte === filtro.id ? '#10b981' : colores.textoSecundario }
                    ]}
                  >
                    {filtro.label}
                  </Text>
                  {tipoReporte === filtro.id && (
                    <Ionicons name="checkmark" size={16} color="#10b981" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={[estilos.buscadorContenedor, { backgroundColor: colores.fondoSecundario, borderColor: colores.borde }]}>
          <Ionicons name="search" size={18} color="#9ca3af" style={estilos.iconoBuscador} />
          <TextInput
            style={[estilos.buscador, { color: colores.texto }]}
            placeholder="Buscar por nombre o fecha..."
            placeholderTextColor="#9ca3af"
            value={busqueda}
            onChangeText={setBusqueda}
          />
          {busqueda.length > 0 && (
            <TouchableOpacity onPress={() => setBusqueda('')}>
              <Ionicons name="close-circle" size={18} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>

        {pagosFiltrados.length > 0 && (
          <TouchableOpacity
            style={estilos.botonCompartir}
            onPress={manejarCompartirReporte}
          >
            <Ionicons name="share-social" size={18} color="#fff" />
            <Text style={estilos.textoCompartir}>Compartir Reporte</Text>
          </TouchableOpacity>
        )}

        {pagosFiltrados.length === 0 ? (
          <View style={estilos.vacio}>
            <Text style={estilos.iconoVacio}>📊</Text>
            <Text style={[estilos.textoVacio, { color: colores.texto }]}>
              {pagos.length === 0 ? 'No hay datos para mostrar' : 'No se encontraron resultados'}
            </Text>
            <Text style={[estilos.textoVacioSecundario, { color: colores.textoSecundario }]}>
              {pagos.length === 0 ? 'Registra pagos para ver reportes' : 'Intenta con otro nombre o fecha'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={pagosPorConductor}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[estilos.tarjetaReporte, { backgroundColor: colores.fondoSecundario, borderColor: colores.borde }]}
                onPress={() => manejarVerPagosConductor(item)}
              >
                <View style={estilos.infoReporte}>
                  <View style={estilos.nombreFecha}>
                    <Text style={[estilos.nombreConductor, { color: colores.texto }]}>
                      {item.nombre}
                    </Text>
                    <View style={estilos.badgeContador}>
                      <Text style={estilos.textoContador}>
                        {item.pagos.length} pago{item.pagos.length !== 1 ? 's' : ''}
                      </Text>
                    </View>
                  </View>
                  <Text style={[estilos.montoReporte, { color: colores.texto }]}>
                    {formatearMoneda(item.totalMonto)}
                  </Text>
                  <Text style={[estilos.telefonoReporte, { color: colores.textoSecundario }]}>
                    📱 {item.telefono}
                  </Text>
                  {item.dni && (
                    <Text style={[estilos.telefonoReporte, { color: colores.textoSecundario }]}>
                      🆔 DNI: {item.dni}
                    </Text>
                  )}
                </View>

                <View style={estilos.accionesReporte}>
                  <TouchableOpacity
                    style={[estilos.botonAccionReporte, { borderColor: colores.borde }]}
                    onPress={() => manejarCompartirPago({
                      conductores: { nombre: item.nombre },
                      pagos: item.pagos
                    })}
                  >
                    <Ionicons name="share-social" size={16} color="#10b981" />
                  </TouchableOpacity>
                  <Ionicons name="chevron-forward" size={20} color="#10b981" />
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </ScrollView>

      <ModalPagosDia
        visible={modalPagosVisible}
        onClose={() => setModalPagosVisible(false)}
        conductor={conductorSeleccionado}
        pagos={pagosFiltrados}
        onPagoEliminado={() => {
          // Recargar según el tipo de reporte
          if (tipoReporte === 'deudores') {
            cargarDeudores();
          }
        }}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  filtrosContenedor: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  botonFiltro: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  botonFiltroActivo: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  textoFiltro: {
    fontSize: 12,
    fontWeight: '600',
  },
  textoFiltroActivo: {
    color: '#fff',
  },
  selectorContenedor: {
    marginBottom: 16,
    zIndex: 10,
  },
  botonSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  textoSelector: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  opcionesSelector: {
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  opcionFiltro: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    gap: 8,
  },
  textoOpcion: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  textoOpcionActivo: {
    fontWeight: '700',
  },
  buscadorContenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconoBuscador: {
    marginRight: 8,
  },
  buscador: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
  },
  resumenContenedor: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  tarjetaResumen: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
  },
  iconoResumen: {
    marginBottom: 6,
  },
  labelResumen: {
    fontSize: 11,
    marginBottom: 4,
    fontWeight: '600',
  },
  montoResumen: {
    fontSize: 16,
    fontWeight: '700',
  },
  botonCompartir: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  textoCompartir: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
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
    marginBottom: 8,
  },
  textoVacioSecundario: {
    fontSize: 14,
  },
  tarjetaReporte: {
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
  },
  infoReporte: {
    flex: 1,
  },
  nombreFecha: {
    marginBottom: 6,
  },
  nombreConductor: {
    fontSize: 15,
    fontWeight: '700',
  },
  badgeContador: {
    backgroundColor: '#10b98120',
    borderColor: '#10b981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  textoContador: {
    fontSize: 11,
    fontWeight: '600',
    color: '#10b981',
  },
  telefonoReporte: {
    fontSize: 12,
    marginTop: 4,
  },
  fechaReporte: {
    fontSize: 12,
    marginTop: 2,
  },
  montoReporte: {
    fontSize: 16,
    fontWeight: '700',
  },
  accionesReporte: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginLeft: 12,
  },
  botonAccionReporte: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  badgeEstado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  textoEstado: {
    fontSize: 11,
    fontWeight: '600',
  },
});
