import Link from "next/link";
import { maskedConfig } from "@/lib/project-config";

const featureCards = [
  {
    title: "Slimme chat-assistent",
    text: "Voer ingrediënten in en ontvang direct receptideeën die verspilling voorkomen.",
    href: "/chat",
    cta: "Start chat",
  },
  {
    title: "Jouw favorieten",
    text: "Bewaar de beste recepten in een overzichtelijke lijst voor later gebruik.",
    href: "/favorieten",
    cta: "Bekijk favorieten",
  },
  {
    title: "Persoonlijk profiel",
    text: "Pas voorkeuren aan zoals dieetwensen, porties en kookniveau.",
    href: "/profiel",
    cta: "Naar profiel",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-2xl md:p-12">
        <p className="mb-4 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
          Nieuwe generatie receptenplatform
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
          Kook slimmer met AI en haal meer uit wat al in je koelkast ligt.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Recepten AI helpt je in seconden aan verrassende recepten, afgestemd op
          jouw ingrediënten, voorkeuren en doelen.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/chat"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Probeer de chat nu
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Account aanmaken
          </Link>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {featureCards.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
          >
            <h2 className="text-xl font-semibold text-white">{card.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.text}</p>
            <Link
              href={card.href}
              className="mt-5 inline-flex rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-white/20"
            >
              {card.cta}
            </Link>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-6 text-sm text-emerald-100">
        <p className="font-semibold">Projectconfiguratie geladen</p>
        <p className="mt-1">Supabase URL: {maskedConfig.supabaseUrl}</p>
        <p>Supabase key preview: {maskedConfig.supabaseKeyPreview}</p>
        <p>OpenAI API key aanwezig: {maskedConfig.openaiConfigured ? "Ja" : "Nee"}</p>
      </section>
    </div>
  );
}
