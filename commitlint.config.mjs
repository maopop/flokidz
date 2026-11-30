// Règle de message de commit : « type(portée): description » — voir docs/BRANCHING.md
// Exemples : feat(auth): ajouter la connexion par SMS  |  fix(booking): corriger le calcul de capacité
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'subject-case': [0],
    'header-max-length': [2, 'always', 100],
  },
};
