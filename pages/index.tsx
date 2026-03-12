import Link from "next/link";
import LogoutButton from "../components/LogoutButton";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <main className="screen-center">
      <section className="auth-card">
        <h1>Welkom</h1>
        <p>Je bent ingelogd met: {user?.email}</p>
        <LogoutButton />
        <p>
          Of gebruik de pagina: <Link href="/logout">/logout</Link>
        </p>
      </section>
    </main>
  );
}
