import { useColorScheme } from 'react-native';

// Suite UI tokens (dark is home, light follows the system). Source of truth:
// the personal-suite design system; the glyph and icon PNGs come from its icon kit.
const dark = {
  bg: '#1A1A1A', surface: '#242424', surfaceRaised: '#2E2E2E', input: '#4D4D4D',
  line: 'rgba(255,255,255,0.12)', ink: '#EBEBEB', inkSecondary: '#BFBFBF',
  accent: '#9B30F5', onAccent: '#FFFFFF', accentText: '#C084FC', accentSoft: 'rgba(155,48,245,0.16)',
  bad: '#F87171', badSoft: 'rgba(248,113,113,0.14)', scrim: 'rgba(0,0,0,0.6)',
};

const light: typeof dark = {
  bg: '#F2F2F2', surface: '#FFFFFF', surfaceRaised: '#EBEBEB', input: '#E3E3E3',
  line: 'rgba(0,0,0,0.10)', ink: '#1A1A1A', inkSecondary: '#4D4D4D',
  accent: '#7700E0', onAccent: '#FFFFFF', accentText: '#6600CC', accentSoft: 'rgba(119,0,224,0.10)',
  bad: '#C81E1E', badSoft: 'rgba(200,30,30,0.10)', scrim: 'rgba(0,0,0,0.4)',
};

export type Colors = typeof dark;

export const useColors = (): Colors => (useColorScheme() === 'light' ? light : dark);

export const fonts = {
  title: 'SpaceGrotesk_600SemiBold',
  body: 'Inter_400Regular',
  label: 'Inter_600SemiBold',
  caption: 'Inter_500Medium',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const radius = { sm: 6, md: 8, lg: 12, xl: 16 };
