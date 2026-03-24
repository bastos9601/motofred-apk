import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { iniciarSesion } from '../../servicios/autenticacion';
import { EntradaTexto } from '../EntradaTexto';
import { Boton } from '../Boton';
import { Alerta } from '../Alerta';
import { validarCorreo, validarContraseña } from '../../utils/validaciones';

export const InicioSesion = ({ onSesionIniciada }) => {
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mostrarContraseña, setMostrarContraseña] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [errores, setErrores] = useState({});

  const validar = () => {
    const nuevosErrores = {};

    if (!correo) {
      nuevosErrores.correo = 'El correo es requerido';
    } else if (!validarCorreo(correo)) {
      nuevosErrores.correo = 'Correo inválido';
    }

    if (!contraseña) {
      nuevosErrores.contraseña = 'La contraseña es requerida';
    } else if (!validarContraseña(contraseña)) {
      nuevosErrores.contraseña = 'Mínimo 6 caracteres';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarInicioSesion = async () => {
    if (!validar()) return;

    setCargando(true);
    const resultado = await iniciarSesion(correo, contraseña);

    if (resultado.exito) {
      setAlerta({ tipo: 'exito', mensaje: 'Sesión iniciada correctamente' });
      setTimeout(() => {
        onSesionIniciada(resultado.datos.user);
      }, 1500);
    } else {
      setAlerta({ tipo: 'error', mensaje: resultado.error });
    }

    setCargando(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={estilos.contenedor}
    >
      <ScrollView contentContainerStyle={estilos.scroll}>
        <View style={estilos.encabezado}>
          <Image
            source={require('../../assets/images/icon.png')}
            style={estilos.logo}
          />
          <Text style={estilos.titulo}>MotoFred</Text>
          <Text style={estilos.subtitulo}>Control de Pagos de Mototaxis</Text>
        </View>

        {alerta && (
          <Alerta
            tipo={alerta.tipo}
            mensaje={alerta.mensaje}
            visible={!!alerta}
            duracion={3000}
          />
        )}

        <View style={estilos.formulario}>
          <EntradaTexto
            etiqueta="Correo Electrónico"
            valor={correo}
            onChangeText={setCorreo}
            placeholder="tu@correo.com"
            tipo="email"
            error={errores.correo}
          />

          <View style={estilos.contenedorContraseña}>
            <EntradaTexto
              etiqueta="Contraseña"
              valor={contraseña}
              onChangeText={setContraseña}
              placeholder="••••••••"
              tipo="default"
              secureTextEntry={!mostrarContraseña}
              error={errores.contraseña}
              estilo={estilos.inputContraseña}
            />
            <TouchableOpacity
              style={estilos.botonOjo}
              onPress={() => setMostrarContraseña(!mostrarContraseña)}
            >
              <Ionicons
                name={mostrarContraseña ? 'eye' : 'eye-off'}
                size={20}
                color="#10b981"
              />
            </TouchableOpacity>
          </View>

          <Boton
            titulo="Iniciar Sesión"
            onPress={manejarInicioSesion}
            cargando={cargando}
            deshabilitado={cargando}
          />

          <Text style={estilos.textoInfo}>
            Usa tus credenciales  para acceder
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  encabezado: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 16,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#10b981',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    color: '#6b7280',
  },
  formulario: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textoInfo: {
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 16,
  },
  contenedorContraseña: {
    position: 'relative',
    marginBottom: 16,
  },
  inputContraseña: {
    paddingRight: 45,
  },
  botonOjo: {
    position: 'absolute',
    right: 12,
    top: 38,
    padding: 8,
  },
});
