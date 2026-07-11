import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Palette } from '@/constants/theme';

const inventoryTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: Palette.gold,
    background: Palette.ink,
    card: Palette.inkRaised,
    text: Palette.text,
    border: Palette.border,
    notification: Palette.gold,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={inventoryTheme}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Palette.ink } }} />
    </ThemeProvider>
  );
}
