"use client";

import { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { addFavorite, getFavorites, type FavoriteRow, type RecipeData } from "@/lib/favorites";
import { supabase } from "@/lib/supabase-client";
import styles from "./page.module.css";

const recipes: RecipeData[] = [
  {
    title: "Pasta met geroosterde groenten",
    description: "Gebruik restgroenten en maak een snelle, smaakvolle maaltijd.",
    ingredients: ["pasta", "courgette", "paprika", "tomaat", "olijfolie"],
  },
  {
    title: "Romige pompoensoep",
    description: "Een verwarmende soep met ingrediënten die vaak overblijven.",
    ingredients: ["pompoen", "ui", "knoflook", "groentebouillon", "room"],
  },
  {
    title: "Shakshuka met spinazie",
    description: "Eieren in kruidige tomatensaus, ideaal voor ontbijt of diner.",
    ingredients: ["eieren", "tomaat", "spinazie", "ui", "komijn"],
  },
];

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("Log in om favorieten op te slaan.");
  const [favorites, setFavorites] = useState<FavoriteRow[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(false);
  const [pendingRecipeTitle, setPendingRecipeTitle] = useState<string | null>(null);

  async function refreshFavorites() {
    setLoadingFavorites(true);
    try {
      const rows = await getFavorites();
      setFavorites(rows);
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Favorieten ophalen mislukt.");
    } finally {
      setLoadingFavorites(false);
    }
  }

  useEffect(() => {
    let mounted = true;

    async function initialize() {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!mounted) {
        return;
      }

      setUser(currentUser);
      if (currentUser) {
        setStatusMessage(`Ingelogd als ${currentUser.email ?? "gebruiker"}.`);
        await refreshFavorites();
      }
    }

    void initialize();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);

      if (nextUser) {
        setStatusMessage(`Ingelogd als ${nextUser.email ?? "gebruiker"}.`);
        void refreshFavorites();
      } else {
        setFavorites([]);
        setStatusMessage("Log in om favorieten op te slaan.");
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const favoritedTitles = useMemo(
    () =>
      new Set(
        favorites.map((favorite) =>
          typeof favorite.recipe_data.title === "string"
            ? favorite.recipe_data.title.toLowerCase()
            : "",
        ),
      ),
    [favorites],
  );

  async function handleSignUp() {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setStatusMessage(`Registreren mislukt: ${error.message}`);
      return;
    }

    setStatusMessage("Account aangemaakt. Controleer je e-mail om te bevestigen.");
  }

  async function handleSignIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setStatusMessage(`Inloggen mislukt: ${error.message}`);
      return;
    }

    setStatusMessage("Inloggen gelukt.");
    await refreshFavorites();
  }

  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setStatusMessage(`Uitloggen mislukt: ${error.message}`);
      return;
    }

    setStatusMessage("Je bent uitgelogd.");
  }

  async function handleAddFavorite(recipe: RecipeData) {
    setPendingRecipeTitle(recipe.title);
    try {
      const newFavorite = await addFavorite(recipe);
      setFavorites((previous) => [newFavorite, ...previous]);
      setStatusMessage(`'${recipe.title}' is toegevoegd aan je favorieten.`);
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Opslaan als favoriet mislukt.");
    } finally {
      setPendingRecipeTitle(null);
    }
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Recepten favorieten (Supabase)</h1>
        <p className={styles.subtitle}>
          Sla recepten op in je eigen <code>favorites</code>-tabel als ingelogde gebruiker.
        </p>

        <section className={styles.authCard}>
          <h2>Account</h2>
          <div className={styles.formRow}>
            <input
              className={styles.input}
              type="email"
              placeholder="E-mailadres"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              className={styles.input}
              type="password"
              placeholder="Wachtwoord"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
          <div className={styles.buttonRow}>
            <button type="button" onClick={handleSignUp}>
              Registreren
            </button>
            <button type="button" onClick={handleSignIn}>
              Inloggen
            </button>
            <button type="button" onClick={handleSignOut} disabled={!user}>
              Uitloggen
            </button>
          </div>
          <p className={styles.status}>{statusMessage}</p>
        </section>

        <section className={styles.grid}>
          {recipes.map((recipe) => {
            const isFavorited = favoritedTitles.has(recipe.title.toLowerCase());
            const isPending = pendingRecipeTitle === recipe.title;

            return (
              <article key={recipe.title} className={styles.recipeCard}>
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <p className={styles.ingredients}>
                  <strong>Ingrediënten:</strong> {recipe.ingredients.join(", ")}
                </p>
                <button
                  type="button"
                  onClick={() => handleAddFavorite(recipe)}
                  disabled={!user || isPending || isFavorited}
                >
                  {isFavorited
                    ? "Al opgeslagen"
                    : isPending
                      ? "Bezig..."
                      : "Markeer als favoriet"}
                </button>
              </article>
            );
          })}
        </section>

        <section className={styles.favoritesCard}>
          <h2>Mijn favorieten</h2>
          {loadingFavorites ? <p>Favorieten laden...</p> : null}
          {!loadingFavorites && favorites.length === 0 ? (
            <p>Nog geen favorieten opgeslagen.</p>
          ) : null}
          <ul className={styles.favoriteList}>
            {favorites.map((favorite) => (
              <li key={favorite.id}>
                <strong>{favorite.recipe_data.title}</strong>{" "}
                <span>
                  ({new Date(favorite.created_at).toLocaleString("nl-NL", { hour12: false })})
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
