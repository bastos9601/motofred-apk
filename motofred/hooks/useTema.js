import { useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

export const useTema = () => {
  const esquemaDispositivo = useColorScheme();
  const [temaOscuro, setTemaOscuro] = useState(esquemaDispositivo === 'dark');

  useEffect(() => {
    setTemaOscuro(esquemaDispositivo === 'dark');
  }, [esquemaDispositivo]);

  const colores = temaOscuro
    ? {
        fondo: '#0f172a',
        fondoSecundario: '#1e293b',
        texto: '#f1f5f9',
        textoSecundario: '#cbd5e1',
        borde: '#334155',
        tarjeta: '#1e293b',
        primario: '#10b981',
        secundario: '#ef4444',
      }
    : {
        fondo: '#f8f9fa',
        fondoSecundario: '#fff',
        texto: '#1f2937',
        textoSecundario: '#6b7280',
        borde: '#e5e7eb',
        tarjeta: '#fff',
        primario: '#10b981',
        secundario: '#ef4444',
      };

  return {
    temaOscuro,
    setTemaOscuro,
    colores,
  };
};
