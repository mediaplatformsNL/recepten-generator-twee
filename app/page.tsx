import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Welkom bij Recepten Generator</h1>
      <p>
        Genereer slimme recepten op basis van wat je al in huis hebt en verminder
        voedselverspilling.
      </p>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Hoofdinterface</h2>
        <p>Ga naar je profielpagina om je gebruikersinformatie en favoriete recepten te bekijken.</p>
        <Link href="/profile" style={{ color: "#2563eb", fontWeight: 600 }}>
          Naar profiel
        </Link>
      </section>
    </main>
  );
}
