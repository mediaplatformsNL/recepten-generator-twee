export default function ProfielPage() {
  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
        <h1 className="text-3xl font-bold text-white">Mijn profiel</h1>
        <p className="mt-2 text-slate-300">
          Beheer je voorkeuren voor recepten, allergieën en kookstijl.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
          <h2 className="font-semibold text-white">Voedingsvoorkeuren</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>• Vegetarisch: uit</li>
            <li>• Glutenvrij: aan</li>
            <li>• Lactosevrij: uit</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
          <h2 className="font-semibold text-white">Kookinstellingen</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>• Moeilijkheid: beginner</li>
            <li>• Max. bereidingstijd: 30 minuten</li>
            <li>• Aantal personen: 2</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
