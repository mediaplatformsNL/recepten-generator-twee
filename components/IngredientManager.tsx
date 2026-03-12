"use client";

import { useState } from "react";

type Ingredient = {
  id: string;
  name: string;
  amount: string;
  unit: string;
};

export const PROJECT_CONFIG = {
  SUPABASE_URL: "https://yostjdgovgnidtaaxfws.supabase.co",
  SUPABASE_ANON_KEY:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvc3RqZGdvdmduaWR0YWF4ZndzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNTE1MzgsImV4cCI6MjA4ODcyNzUzOH0.JE1vLCkwddVrzs-WuKAj3GmqGxSFalzlbHoFLS8czNQ",
  // OpenAI keys horen server-side thuis; zet de echte waarde in .env.local.
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? "",
};

const createIngredient = (): Ingredient => ({
  id: crypto.randomUUID(),
  name: "",
  amount: "",
  unit: "",
});

export default function IngredientManager() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    createIngredient(),
  ]);

  const addIngredient = () => {
    setIngredients((prev) => [...prev, createIngredient()]);
  };

  const removeIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((ingredient) => ingredient.id !== id));
  };

  const updateIngredient = (
    id: string,
    field: keyof Omit<Ingredient, "id">,
    value: string,
  ) => {
    setIngredients((prev) =>
      prev.map((ingredient) =>
        ingredient.id === id ? { ...ingredient, [field]: value } : ingredient,
      ),
    );
  };

  return (
    <section>
      <h2>Ingrediënten toevoegen</h2>
      <p>Voeg meerdere ingrediënten toe, bewerk ze of verwijder ze.</p>

      <div style={{ display: "grid", gap: "0.75rem", marginBottom: "1rem" }}>
        {ingredients.map((ingredient, index) => (
          <div
            key={ingredient.id}
            style={{
              display: "grid",
              gap: "0.5rem",
              gridTemplateColumns: "2fr 1fr 1fr auto",
            }}
          >
            <input
              aria-label={`Ingrediënt ${index + 1} naam`}
              placeholder="Naam (bv. tomaat)"
              value={ingredient.name}
              onChange={(event) =>
                updateIngredient(ingredient.id, "name", event.target.value)
              }
            />

            <input
              aria-label={`Ingrediënt ${index + 1} hoeveelheid`}
              placeholder="Hoeveelheid"
              value={ingredient.amount}
              onChange={(event) =>
                updateIngredient(ingredient.id, "amount", event.target.value)
              }
            />

            <input
              aria-label={`Ingrediënt ${index + 1} eenheid`}
              placeholder="Eenheid"
              value={ingredient.unit}
              onChange={(event) =>
                updateIngredient(ingredient.id, "unit", event.target.value)
              }
            />

            <button type="button" onClick={() => removeIngredient(ingredient.id)}>
              Verwijderen
            </button>
          </div>
        ))}
      </div>

      <button type="button" onClick={addIngredient}>
        + Ingrediënt toevoegen
      </button>

      <pre style={{ marginTop: "1rem", whiteSpace: "pre-wrap" }}>
        {JSON.stringify(ingredients, null, 2)}
      </pre>
    </section>
  );
}
