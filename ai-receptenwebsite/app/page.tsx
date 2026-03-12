import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const hasSupabaseAnonKey = Boolean(process.env.SUPABASE_ANON_KEY);
  const hasOpenAiApiKey = Boolean(process.env.OPENAI_API_KEY);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>ai-receptenwebsite is geconfigureerd</h1>
          <p>Project is aangemaakt met Next.js + TypeScript.</p>
          <ul>
            <li>SUPABASE_URL: {supabaseUrl ?? "niet ingesteld"}</li>
            <li>SUPABASE_ANON_KEY geladen: {hasSupabaseAnonKey ? "ja" : "nee"}</li>
            <li>OPENAI_API_KEY geladen: {hasOpenAiApiKey ? "ja" : "nee"}</li>
          </ul>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/next.svg"
              alt="Next.js logomark"
              width={16}
              height={16}
            />
            Next.js Docs
          </a>
          <a
            className={styles.secondary}
            href="https://supabase.com/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Supabase Docs
          </a>
        </div>
      </main>
    </div>
  );
}
