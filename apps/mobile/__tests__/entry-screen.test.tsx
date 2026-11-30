import { fireEvent, render, screen } from '@testing-library/react-native';
import { Alert } from 'react-native';

import EntryScreen from '@/app/index';

const mockReplace = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace }),
}));

describe('EntryScreen', () => {
  beforeEach(() => {
    mockReplace.mockClear();
    jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("affiche l'affiche de l'événement avec son prix et son bouton", async () => {
    await render(<EntryScreen />);

    expect(screen.getByText('Atelier créatif')).toBeTruthy();
    expect(screen.getByText('Art, cuisine ou sciences, selon la semaine')).toBeTruthy();
    expect(screen.getByText('150 dh')).toBeTruthy();
    expect(screen.getByText('Réserver ma place')).toBeTruthy();
    // Le jour est toujours un mercredi à 15:00 (la date exacte dépend d'aujourd'hui).
    expect(screen.getByText(/^mer\. \d{1,2} .+, 15:00$/)).toBeTruthy();
  });

  it('explique que la réservation arrive bientôt quand on touche le bouton', async () => {
    await render(<EntryScreen />);

    await fireEvent.press(screen.getByText('Réserver ma place'));

    expect(Alert.alert).toHaveBeenCalledWith('Bientôt disponible', expect.any(String));
  });

  it("ouvre l'accueil quand on ferme l'affiche", async () => {
    await render(<EntryScreen />);

    await fireEvent.press(screen.getByLabelText('Fermer'));

    expect(mockReplace).toHaveBeenCalledWith('/home');
  });
});
