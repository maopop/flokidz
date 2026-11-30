import { StyleSheet, Text, View } from 'react-native';

import { getAppEnv } from '@/lib/config';
import { useColors } from '@/theme/useColors';

/** Écran d'accueil provisoire : sert de « fumée » pour vérifier que toute la chaîne fonctionne. */
export default function HomeScreen() {
  const colors = useColors();
  const appEnv = getAppEnv();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.coralDark }]}>Flokiz</Text>
      <Text style={[styles.subtitle, { color: colors.ink }]}>
        Le centre de jeux, dans ta poche.
      </Text>
      {appEnv !== 'production' && (
        <View style={[styles.badge, { backgroundColor: colors.yellow }]}>
          <Text style={styles.badgeText}>Version {appEnv}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 44, fontWeight: '800' },
  subtitle: { fontSize: 18, textAlign: 'center' },
  badge: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: 12 },
  badgeText: { color: '#2B2A33', fontWeight: '700', fontSize: 12 },
});
