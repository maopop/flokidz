/**
 * Couleurs de l'affiche d'événement : elles se posent sur une PHOTO, donc elles ne changent pas
 * avec le mode sombre (texte blanc sur dégradé noir, comme dans le prototype).
 */
export const posterColors = {
  text: '#FFFFFF',
  pillBackground: '#FFFFFF',
  pillText: '#1F3A35',
  gradientTop: 'rgba(10,10,14,0)',
  gradientBottom: 'rgba(10,10,14,0.86)',
  shadow: '#000000',
} as const;
