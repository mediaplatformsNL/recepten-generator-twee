export default function ChatPage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
        <h1 className="text-lg font-semibold text-white">Gespreksgeschiedenis</h1>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li className="rounded-lg bg-white/5 px-3 py-2">Recept met paprika</li>
          <li className="rounded-lg bg-white/5 px-3 py-2">Snelle lunch ideeën</li>
          <li className="rounded-lg bg-white/5 px-3 py-2">Vegetarische opties</li>
        </ul>
      </aside>

      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="text-2xl font-bold text-white">Recepten Chat</h2>
        <p className="mt-2 text-slate-300">
          Vertel wat je in huis hebt en ontvang direct een gepersonaliseerd
          receptvoorstel.
        </p>

        <div className="mt-8 space-y-4">
          <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm text-slate-100">
            Ik heb tomaat, courgette en pasta. Wat kan ik koken?
          </div>
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-cyan-500/20 px-4 py-3 text-sm text-cyan-100">
            Probeer een romige courgette-pasta met geroosterde tomaat en knoflook.
          </div>
        </div>

        <form className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Typ je ingrediënten of vraag..."
            className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none ring-cyan-400 placeholder:text-slate-500 focus:ring-2"
          />
          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Verstuur
          </button>
        </form>
      </div>
    </section>
  );
}
