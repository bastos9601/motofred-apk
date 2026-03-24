import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// Categorías de pantalla
export const SCREEN_SIZE = {
  SMALL: 'small',      // < 375px (iPhone SE, etc)
  MEDIUM: 'medium',    // 375-414px (iPhone 12, etc)
  LARGE: 'large',      // 414-500px (iPhone 14 Pro Max, etc)
  XLARGE: 'xlarge',    // > 500px (Tablets, etc)
};

// Detectar tamaño de pantalla
export const getScreenSize = () => {
  if (width < 375) return SCREEN_SIZE.SMALL;
  if (width < 414) return SCREEN_SIZE.MEDIUM;
  if (width < 500) return SCREEN_SIZE.LARGE;
  return SCREEN_SIZE.XLARGE;
};

// Escalar valores basado en ancho de pantalla
export const scale = (size) => {
  return (width / 375) * size;
};

// Escalar valores basado en alto de pantalla
export const verticalScale = (size) => {
  return (height / 812) * size;
};

// Escalar moderadamente (entre scale y verticalScale)
export const moderateScale = (size, factor = 0.5) => {
  return size + (scale(size) - size) * factor;
};

// Tamaños de fuente responsivos
export const FONT_SIZES = {
  xs: moderateScale(10),
  sm: moderateScale(12),
  base: moderateScale(14),
  lg: moderateScale(16),
  xl: moderateScale(18),
  '2xl': moderateScale(20),
  '3xl': moderateScale(24),
  '4xl': moderateScale(28),
  '5xl': moderateScale(32),
};

// Espaciado responsivo
export const SPACING = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(12),
  lg: moderateScale(16),
  xl: moderateScale(20),
  '2xl': moderateScale(24),
  '3xl': moderateScale(32),
};

// Tamaños de iconos responsivos
export const ICON_SIZES = {
  xs: moderateScale(16),
  sm: moderateScale(20),
  md: moderateScale(24),
  lg: moderateScale(32),
  xl: moderateScale(40),
  '2xl': moderateScale(48),
};

// Dimensiones responsivas
export const DIMENSIONS = {
  screenWidth: width,
  screenHeight: height,
  isSmallScreen: width < 375,
  isMediumScreen: width >= 375 && width < 414,
  isLargeScreen: width >= 414 && width < 500,
  isXLargeScreen: width >= 500,
  isTablet: width > 600,
};

// Padding/Margin responsivos para contenedores
export const CONTAINER_PADDING = {
  horizontal: moderateScale(12),
  vertical: moderateScale(16),
};

// Tamaño de tarjeta responsivo
export const CARD_DIMENSIONS = {
  width: width - CONTAINER_PADDING.horizontal * 2,
  minHeight: moderateScale(80),
  borderRadius: moderateScale(12),
};

// Tamaño de botón responsivo
export const BUTTON_DIMENSIONS = {
  height: moderateScale(48),
  borderRadius: moderateScale(8),
  paddingHorizontal: moderateScale(16),
};

export default {
  scale,
  verticalScale,
  moderateScale,
  getScreenSize,
  FONT_SIZES,
  SPACING,
  ICON_SIZES,
  DIMENSIONS,
  CONTAINER_PADDING,
  CARD_DIMENSIONS,
  BUTTON_DIMENSIONS,
};
