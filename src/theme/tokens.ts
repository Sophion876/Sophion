/**
 * Design tokens — fuente única de verdad para color, tipografía, espaciado
 * y radios de borde. Ver /docs/design-system.md para el detalle y la razón
 * de cada valor. Nunca hardcodear un hex/tamaño directo en un componente:
 * siempre importar desde aquí.
 */

export const colors = {
  dark: {
    background: '#0A0A0A',
    surface: '#121212',
    border: 'rgba(255,255,255,0.06)',
    textPrimary: '#EDEDED',
    textSecondary: '#8C8C8C',
    textTertiary: '#4A4A4A',
  },
  light: {
    background: '#FAFAFA',
    surface: '#FFFFFF',
    border: 'rgba(0,0,0,0.07)',
    textPrimary: '#1A1A1A',
    textSecondary: '#6B6B6B',
    textTertiary: '#B0B0B0',
  },
  accent: {
    focus: '#7C6AEF', // violeta — foco / interacción (general, incluye Identity)
    progress: '#34C77B', // verde esmeralda — streaks, metas completadas
    pending: '#E8A33D', // ámbar — tareas sin procesar, journal pendiente
    destructive: '#FF6B5B', // rojo coral — confirmaciones destructivas, gastos
    identity: '#C9A876', // dorado tenue — SOLO vistas de Identity/Vision
    /**
     * Cyan eléctrico — SOLO Goals (reemplaza `focus` ahí, no en el resto de
     * la app). Un solo hex no pasa AA 4.5:1 sobre fondo casi-negro Y casi-
     * blanco a la vez (los extremos son matemáticamente incompatibles), así
     * que va por modo: `dark` es el cyan brillante pedido (#22D3EE, ~10:1
     * sobre surface/background oscuros); `light` es una versión más oscura
     * y saturada (#0E7490, ~5:1 sobre surface/background claros) para no
     * fallar el contraste en modo claro.
     */
    goals: {
      dark: '#22D3EE',
      light: '#0E7490',
    },
  },
} as const;

export const fonts = {
  body: 'Geist', // Geist Regular — cuerpo de texto, texto de apoyo, cualquier texto que no sea título/subtítulo/cifra
  bodyMedium: 'Geist-Medium',
  bodySemiBold: 'Geist-SemiBold', // títulos de pantalla (Vision, Goals, Dashboard)
  bodyBold: 'Geist-Bold',
  serif: 'InstrumentSerif', // Instrument Serif Regular — subtítulos dentro de cards y momentos reflexivos. NUNCA con fontStyle: 'italic' (solo se embebió el .ttf Regular, sin cursiva, a propósito)
  mono: 'GeistMono', // números, timestamps, cifras financieras
  button: 'GeistMono', // labels de botones primarios/secundarios (Guardar, Cancelar, etc.)
  pixel: 'PixelFont', // micro-badges de logro — uso muy restringido
} as const;

export const fontSizes = {
  xs: 11,
  sm: 13,
  base: 15,
  lg: 18,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 64,
} as const;

export const radii = {
  card: 12,
  pill: 9999,
  input: 10,
} as const;

export const shadows = {
  none: undefined,
  overlay: '0 20px 40px rgba(0,0,0,0.3)', // solo modales/overlays
} as const;

export type ColorScheme = 'dark' | 'light';
