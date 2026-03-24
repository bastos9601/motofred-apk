import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { obtenerUsuarioActual, cerrarSesion } from '../../servicios/autenticacion';
import { Boton } from '../Boton';
import { Cargando } from '../Cargando';
import { Alerta } from '../Alerta';

export const Perfil = ({ onSesionCerrada }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState(null);

  useEffect(() => {
    cargarUsuario();
  }, []);

  const cargarUsuario = async () => {
    setCargando(true);
    const resultado = await obtenerUsuarioActual();
    if (resultado.exito) {
      setUsuario(resultado.usuario);
    } else {
      setAlerta({ tipo: 'error', mensaje: 'Error al cargar usuario' });
    }
    setCargando(false);
  };

  const manejarCerrarSesion = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que deseas cerrar sesión?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Cerrar Sesión',
          onPress: async () => {
            setCargando(true);
            const resultado = await cerrarSesion();
            if (resultado.exito) {
              setAlerta({ tipo: 'exito', mensaje: 'Sesión cerrada' });
              setTimeout(() => {
                onSesionCerrada();
              }, 1500);
            } else {
              setAlerta({ tipo: 'error', mensaje: resultado.error });
            }
            setCargando(false);
          },
        },
      ]
    );
  };

  if (cargando) {
    return <Cargando mensaje="Cargando perfil..." />;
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

      <ScrollView contentContainerStyle={estilos.scroll}>
        <View style={estilos.encabezado}>
          <Text style={estilos.titulo}>Mi Perfil</Text>
        </View>

        <View style={estilos.tarjeta}>
          <View style={estilos.avatar}>
            <Text style={estilos.iniciales}>
              {usuario?.email?.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={estilos.info}>
            <Text style={estilos.label}>Correo Electrónico</Text>
            <Text style={estilos.valor}>{usuario?.email}</Text>

            <Text style={[estilos.label, { marginTop: 16 }]}>ID de Usuario</Text>
            <Text style={[estilos.valor, estilos.id]}>{usuario?.id}</Text>

            <Text style={[estilos.label, { marginTop: 16 }]}>Cuenta Creada</Text>
            <Text style={estilos.valor}>
              {new Date(usuario?.created_at).toLocaleDateString('es-CO')}
            </Text>
          </View>
        </View>

        <View style={estilos.seccion}>
          <Text style={estilos.tituloSeccion}>Acciones</Text>
          <Boton
            titulo="Cerrar Sesión"
            onPress={manejarCerrarSesion}
            estilo="secundario"
            cargando={cargando}
            deshabilitado={cargando}
          />
        </View>

        <View style={estilos.info}>
          <Text style={estilos.textoInfo}>
            MotoFred v1.0.0{'\n'}
            Control de Pagos de Mototaxis
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scroll: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  encabezado: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  tarjeta: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iniciales: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  info: {
    width: '100%',
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 4,
  },
  valor: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '500',
  },
  id: {
    fontSize: 11,
    fontFamily: 'monospace',
  },
  seccion: {
    marginBottom: 20,
  },
  tituloSeccion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  textoInfo: {
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 20,
  },
});
