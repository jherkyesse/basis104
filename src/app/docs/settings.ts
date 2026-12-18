// Must match $themes in constants/styles/colors.scss and $sizes in size.scss.
export const themes = [
  'basic',
  'indigo',
  'ocean',
  'forest',
  'sunset',
  'rose',
  'classic',
  'grape',
  'midnight',
] as const;
export type Theme = (typeof themes)[number];

/** data-scheme values: auto follows the operating system. */
export const schemes = ['light', 'dark', 'auto'] as const;
export type Scheme = (typeof schemes)[number];

export const sizes = [
  '3xs',
  '2xs',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
] as const;
export type Size = (typeof sizes)[number];

/** data-density values, roomiest first; compact is the default. */
export const densities = [
  'spacious',
  'comfortable',
  'compact',
  'dense',
  'tight',
] as const;
export type Density = (typeof densities)[number];

export const sizeFontPx: Record<Size, number> = {
  '3xs': 11,
  '2xs': 12,
  xs: 13,
  sm: 14,
  md: 15,
  lg: 16,
  xl: 17,
  '2xl': 18,
  '3xl': 19,
  '4xl': 20,
};

export const themeDescriptions: Record<Theme, string> = {
  basic: 'Grey, black and white · grey buttons',
  indigo: 'Neutral zinc · indigo',
  ocean: 'Slate · sky blue',
  forest: 'Warm stone · emerald',
  sunset: 'Warm stone · orange',
  rose: 'Neutral zinc · rose',
  classic: 'Neutral zinc · crimson',
  grape: 'Neutral zinc · violet',
  midnight: 'Slate · cyan',
};
