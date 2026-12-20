/**
 * Winter palette. Screens use the semantic names below, never raw hex values,
 * so a palette change happens in one place.
 */
const palette = {
  night: '#031e26',
  nightCard: '#0a2a35',
  slate: '#1a2e3a',
  mist: '#c4d4e6',
  iceBlue: '#9abce0',
  metalBlue: '#4474a3',
  skyBlue: '#5d8cbb',
  glacier: '#7fb0d4',
  frost: '#d1e7f5',
  snow: '#e8f4f8',
  wine: '#a4335a',
  winterRed: '#c84c64',
  pine: '#4da399',
  amber: '#d4a15f',
  gold: '#ffd700',
  white: '#ffffff',
  black: '#000000',
  gray50: '#f4f4f4',
  gray100: '#f2f2f2',
  gray400: '#999999',
  gray500: '#777777',
  gray800: '#333333',
} as const;

export const colors = {
  // Surfaces
  background: palette.white,
  surface: palette.snow,
  surfaceMuted: palette.gray50,
  imagePlaceholder: palette.gray100,
  backgroundDark: palette.night,
  card: palette.nightCard,

  // Text
  text: palette.slate,
  textStrong: palette.black,
  textBody: palette.gray800,
  textMuted: palette.gray500,
  textOnImage: palette.white,
  textOnDark: palette.snow,
  textLight: palette.mist,
  placeholder: palette.gray400,

  // Actions and accents
  primary: palette.metalBlue,
  primarySoft: palette.iceBlue,
  accent: palette.skyBlue,
  inactive: palette.glacier,
  border: palette.frost,
  highlight: palette.wine,

  // Status
  danger: palette.winterRed,
  success: palette.pine,
  warning: palette.amber,
  rating: palette.gold,

  // Effects
  shadow: palette.black,
  scrim: 'rgba(0, 0, 0, 0.4)',
  textShadow: 'rgba(0, 0, 0, 0.6)',
  overlay: '#031e26cc',
} as const;

export type ColorToken = keyof typeof colors;
