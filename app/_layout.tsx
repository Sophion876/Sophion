import '@/theme/global.css';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { useSession } from '@/hooks/useSession';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const { session, loading: sessionLoading } = useSession();
  const [fontsLoaded, fontError] = useFonts({
    Geist: require('../assets/fonts/Geist-Regular.ttf'),
    'Geist-Medium': require('../assets/fonts/Geist-Medium.ttf'),
    'Geist-SemiBold': require('../assets/fonts/Geist-SemiBold.ttf'),
    'Geist-Bold': require('../assets/fonts/Geist-Bold.ttf'),
    InstrumentSerif: require('../assets/fonts/InstrumentSerif-Regular.ttf'),
    GeistMono: require('../assets/fonts/GeistMono-Regular.ttf'),
  });

  // Fuentes y sesión deben quedar listas antes de mostrar cualquier UI — así
  // ningún texto renderiza ni una vez con el fallback del sistema. Mientras
  // tanto se queda el splash nativo (sin JS/Text de por medio).
  const ready = (fontsLoaded || Boolean(fontError)) && !sessionLoading;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={Boolean(session)}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(modals)" options={{ presentation: 'modal' }} />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}
