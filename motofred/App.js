import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from './servicios/supabase';

// Pantallas
import { InicioSesion } from './componentes/pantallas/InicioSesion';
import { Pagos } from './componentes/pantallas/Pagos';
import { Conductores } from './componentes/pantallas/Conductores';
import { Mototaxis } from './componentes/pantallas/Mototaxis';
import { Reportes } from './componentes/pantallas/Reportes';
import { Cargando } from './componentes/Cargando';
import { PantallaCarga } from './componentes/PantallaCarga';

const Tab = createBottomTabNavigator();

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [mostrarSplash, setMostrarSplash] = useState(true);

  useEffect(() => {
    verificarSesion();
  }, []);

  const verificarSesion = async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (data?.session) {
        setUsuario(data.session.user);
      }
    } catch (error) {
      console.error('Error verificando sesión:', error);
    } finally {
      setCargando(false);
    }
  };

  if (mostrarSplash) {
    return <PantallaCarga onFinish={() => setMostrarSplash(false)} />;
  }

  if (cargando) {
    return <Cargando mensaje="Iniciando MotoFred..." />;
  }

  if (!usuario) {
    return (
      <InicioSesion
        onSesionIniciada={(user) => setUsuario(user)}
      />
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Pagos') {
              iconName = focused ? 'cash' : 'cash-outline';
            } else if (route.name === 'Conductores') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Mototaxis') {
              iconName = focused ? 'bicycle' : 'bicycle-outline';
            } else if (route.name === 'Reportes') {
              iconName = focused ? 'bar-chart' : 'bar-chart-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#10b981',
          tabBarInactiveTintColor: '#9ca3af',
          tabBarStyle: {
            backgroundColor: '#ffffffff',
            borderTopColor: '#e5e7eb',
            paddingBottom: 4,
            paddingTop: 4,
            height: 100,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '500',
          },
        })}
      >
        <Tab.Screen
          name="Pagos"
          component={Pagos}
          options={{ title: 'Pagos' }}
        />
        <Tab.Screen
          name="Conductores"
          component={Conductores}
          options={{ title: 'Conductores' }}
        />
        <Tab.Screen
          name="Mototaxis"
          component={Mototaxis}
          options={{ title: 'Mototaxis' }}
        />
        <Tab.Screen
          name="Reportes"
          options={{ title: 'Reportes' }}
        >
          {(props) => (
            <Reportes
              {...props}
              onSesionCerrada={() => setUsuario(null)}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
