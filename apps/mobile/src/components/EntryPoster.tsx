import { LinearGradient } from 'expo-linear-gradient';
import { Image, type ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

import { posterColors } from '@/theme/poster';
import { fonts } from '@/theme/typography';

type Props = {
  image: ImageSourcePropType;
  /** Ex. « mer. 2 déc., 15:00 » (déjà formaté). */
  dateLabel: string;
  title: string;
  description: string;
  /** Ex. « 150 dh » (déjà formaté). */
  priceLabel: string;
};

/**
 * L'affiche de l'événement : grande photo, dégradé sombre en bas, puis date, titre, accroche
 * et prix. Composant d'affichage pur : il ne calcule rien, il reçoit des textes prêts à montrer.
 */
export function EntryPoster({ image, dateLabel, title, description, priceLabel }: Props) {
  return (
    // Deux couches : l'ombre doit rester visible (elle serait coupée par `overflow: hidden`).
    <View style={styles.shadow}>
      <View style={styles.card}>
        <Image
          source={image}
          style={styles.photo}
          resizeMode="cover"
          accessibilityLabel={`Affiche : ${title}`}
        />
        <LinearGradient
          colors={[posterColors.gradientTop, posterColors.gradientBottom]}
          locations={[0.38, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.content}>
          <View style={styles.datePill}>
            <Text style={styles.dateText}>{dateLabel}</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.price}>{priceLabel}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    width: '100%',
    aspectRatio: 3 / 4,
    maxHeight: '100%',
    borderRadius: 26,
    shadowColor: posterColors.shadow,
    shadowOpacity: 0.22,
    shadowRadius: 17,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  card: {
    flex: 1,
    borderRadius: 26,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  // Largeur et hauteur explicites : sinon une image locale garde sa taille d'origine (840×913).
  photo: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  content: { paddingVertical: 24, paddingHorizontal: 22, alignItems: 'flex-start' },
  datePill: {
    backgroundColor: posterColors.pillBackground,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  dateText: { fontFamily: fonts.bodyHeavy, fontSize: 13, color: posterColors.pillText },
  title: {
    fontFamily: fonts.heading,
    fontSize: 36,
    lineHeight: 38,
    color: posterColors.text,
    marginTop: 12,
    marginBottom: 8,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: posterColors.text,
    opacity: 0.95,
  },
  price: {
    fontFamily: fonts.heading,
    fontSize: 30,
    color: posterColors.text,
    marginTop: 12,
  },
});
