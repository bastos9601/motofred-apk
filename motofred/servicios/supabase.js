import { createClient } from '@supabase/supabase-js';

// Reemplaza con tus credenciales de Supabase
const URL_SUPABASE = 'https://zigborqmttwblepsmivy.supabase.co';
const CLAVE_ANON = 'sb_publishable_6xzOeB1OMTgzjmpGob7Sug_8CcJD9eu';

// Para subir archivos, usamos la clave de servicio
// IMPORTANTE: Esta clave debe estar en variables de entorno en producción
const CLAVE_SERVICIO = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InppZ2JvcnFtdHR3YmxlcHNtaXZ5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDMxNDk3NCwiZXhwIjoyMDg5ODkwOTc0fQ.Yr31qF5iK99cSd4LJJ-Lqpvcdal9T3wynRNs9LfCewk';

// Cliente para operaciones normales (anónimo)
export const supabase = createClient(URL_SUPABASE, CLAVE_ANON);

// Cliente para subir archivos (con permisos de servicio)
export const supabaseAdmin = createClient(URL_SUPABASE, CLAVE_SERVICIO);
