import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { LoginScreen } from '@/components/login-screen';
import { Palette } from '@/constants/theme';
import { useAuth } from '@/hooks/use-auth';
import { InventoryScreen } from '@/screens/inventory-screen';

export default function InventoryRoute() {
  const auth = useAuth();

  if (auth.isRestoring) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator color={Palette.accent} size="large" />
      </View>
    );
  }

  if (!auth.session) {
    return <LoginScreen onLogin={auth.login} onRegister={auth.register} />;
  }

  return <InventoryScreen session={auth.session} onLogout={auth.logout} />;
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.ink,
  },
});
