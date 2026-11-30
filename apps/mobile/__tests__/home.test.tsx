import { render, screen } from '@testing-library/react-native';

import HomeScreen from '@/app/index';

describe('HomeScreen', () => {
  it("affiche le nom de l'app et la version de test", async () => {
    await render(<HomeScreen />);

    expect(screen.getByText('Flokiz')).toBeTruthy();
    // En test, APP_ENV n'est pas défini → variante « development » (badge visible).
    expect(screen.getByText('Version development')).toBeTruthy();
  });
});
