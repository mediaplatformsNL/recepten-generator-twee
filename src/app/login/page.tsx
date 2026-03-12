export default function LoginPage() {
  return (
    <section className="mx-auto w-full max-w-lg rounded-2xl border border-white/10 bg-slate-900/60 p-8">
      <h1 className="text-3xl font-bold text-white">Inloggen</h1>
      <p className="mt-2 text-slate-300">
        Welkom terug! Log in en ga verder met jouw persoonlijke recepten.
      </p>

      <form className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-slate-200">
            E-mailadres
          </label>
          <input
            id="email"
            type="email"
            placeholder="jij@voorbeeld.nl"
            className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none ring-cyan-400 placeholder:text-slate-500 focus:ring-2"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm text-slate-200">
            Wachtwoord
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none ring-cyan-400 placeholder:text-slate-500 focus:ring-2"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Inloggen
        </button>
      </form>
    </section>
  );
}
