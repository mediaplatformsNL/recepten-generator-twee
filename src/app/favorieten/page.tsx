const favorites = [
  {
    title: "Romige pompoensoep",
    subtitle: "Klaar in 25 min · 4 ingrediënten",
  },
  {
    title: "Snelle groente wraps",
    subtitle: "Klaar in 15 min · Restjesvriendelijk",
  },
  {
    title: "Ovenfrittata met courgette",
    subtitle: "Klaar in 30 min · Eiwitrijk",
  },
];

export default function FavorietenPage() {
  return (
    <section className="space-y-6">
      <header className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
        <h1 className="text-3xl font-bold text-white">Favoriete recepten</h1>
        <p className="mt-2 text-slate-300">
          Hier bewaar je recepten die je later opnieuw wilt maken.
        </p>
      </header>

      <div className="grid gap-4">
        {favorites.map((recipe) => (
          <article
            key={recipe.title}
            className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-slate-900/50 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="text-lg font-semibold text-white">{recipe.title}</h2>
              <p className="text-sm text-slate-300">{recipe.subtitle}</p>
            </div>
            <button className="self-start rounded-lg border border-rose-300/40 px-3 py-2 text-sm font-medium text-rose-200 transition hover:bg-rose-400/10">
              Verwijderen
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
