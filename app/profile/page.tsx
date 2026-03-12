"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type UserProfile = {
  id: string;
  full_name: string | null;
  username: string | null;
  avatar_url: string | null;
  updated_at: string | null;
};

const dummyFavoriteRecipes = [
  "Pasta met geroosterde groenten",
  "Romige pompoensoep",
  "Shakshuka met paprika",
  "Aardappel-prei ovenschotel",
];

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      setError(null);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        setError(userError.message);
        setLoading(false);
        return;
      }

      if (!user) {
        setLoading(false);
        return;
      }

      setUserId(user.id);
      setEmail(user.email ?? null);

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name, username, avatar_url, updated_at")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        setError(profileError.message);
      } else {
        setProfile(profileData);
      }

      setLoading(false);
    }

    void loadProfile();
  }, []);

  return (
    <main>
      <h1>Mijn profiel</h1>
      <p>Hier zie je je profielinformatie en favoriete recepten.</p>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Profielinformatie</h2>
        {loading && <p>Profiel wordt geladen...</p>}
        {!loading && error && <p style={{ color: "#b91c1c" }}>Fout: {error}</p>}
        {!loading && !error && !userId && (
          <p>Er is geen ingelogde gebruiker gevonden. Log in om je profiel te bekijken.</p>
        )}
        {!loading && !error && userId && (
          <div>
            <p>
              <strong>User ID:</strong> {userId}
            </p>
            <p>
              <strong>E-mail:</strong> {email ?? "Onbekend"}
            </p>
            <p>
              <strong>Naam:</strong> {profile?.full_name ?? "Nog niet ingesteld"}
            </p>
            <p>
              <strong>Gebruikersnaam:</strong> {profile?.username ?? "Nog niet ingesteld"}
            </p>
            <p>
              <strong>Laatst bijgewerkt:</strong>{" "}
              {profile?.updated_at
                ? new Date(profile.updated_at).toLocaleString("nl-NL")
                : "Onbekend"}
            </p>
          </div>
        )}
      </section>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ marginTop: 0 }}>Favoriete recepten</h2>
        <p>Voor nu is dit dummy data; in de volgende stap koppelen we dit aan Supabase.</p>
        <ul className="list">
          {dummyFavoriteRecipes.map((recipe) => (
            <li key={recipe}>{recipe}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
