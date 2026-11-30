import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EntryPoster } from '@/components/EntryPoster';
import { PrimaryButton } from '@/components/PrimaryButton';
import { demoEventImage, getDemoEntryPoster } from '@/data/demoEvent';
import { formatEventDateLabel } from '@/domain/dates';
import { formatDirhams } from '@/domain/money';
import { useColors } from '@/theme/useColors';

/**
 * Écran d'entrée : l'affiche de l'événement mis en avant, plein écran, avec un bouton d'action.
 * Fiche : docs/specs/05-design-prototype-port.md (étape 5b).
 */
export default function EntryScreen() {
  const router = useRouter();
  const colors = useColors();
  const { event, ctaLabel } = useMemo(() => getDemoEntryPoster(new Date()), []);

  const goToHome = () => router.replace('/home');

  const onReserve = () => {
    // La réservation réelle arrive avec la fiche 03 (créneaux) : en attendant, on le dit clairement.
    Alert.alert(
      'Bientôt disponible',
      'La réservation depuis cet écran arrive dans une prochaine version.',
    );
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.surface }]}>
      {/* Bouton dans le flux (pas en position absolue) : il reste sous l'heure et la batterie. */}
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Fermer"
          onPress={goToHome}
          hitSlop={8}
          style={[styles.close, { backgroundColor: colors.line }]}
        >
          <Text style={[styles.closeIcon, { color: colors.ink }]}>✕</Text>
        </Pressable>
      </View>

      <View style={styles.posterArea}>
        <EntryPoster
          image={demoEventImage}
          dateLabel={formatEventDateLabel(event.date, event.time)}
          title={event.title}
          description={event.description}
          priceLabel={formatDirhams(event.priceCentimes)}
        />
      </View>

      <PrimaryButton label={ctaLabel} onPress={onReserve} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 18, paddingBottom: 20 },
  header: { alignItems: 'flex-end', paddingTop: 12, marginRight: -6 },
  close: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: { fontSize: 16, fontWeight: '700' },
  posterArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 18,
  },
});
