import { env, isProduction } from '@/lib/env';

/** Écran provisoire : sera remplacé par la connexion gérant puis le tableau de bord. */
export default function App() {
  return (
    <main className="shell">
      <section className="card">
        <h1>Flokiz</h1>
        <p>Back-office du centre de jeux</p>
        {!isProduction && <span className="badge">Version {env.appEnv}</span>}
      </section>
    </main>
  );
}
