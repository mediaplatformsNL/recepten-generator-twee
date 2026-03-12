import { supabase } from "./supabase-client";

export type RecipeData = {
  title: string;
  description: string;
  ingredients: string[];
};

export type FavoriteRow = {
  id: string;
  user_id: string;
  recipe_data: RecipeData;
  created_at: string;
};

async function getCurrentUserId(): Promise<string> {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw new Error(`Kon gebruiker niet ophalen: ${error.message}`);
  }

  if (!user) {
    throw new Error("Je moet ingelogd zijn om favorieten te beheren.");
  }

  return user.id;
}

export async function addFavorite(recipeData: RecipeData): Promise<FavoriteRow> {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from("favorites")
    .insert({
      user_id: userId,
      recipe_data: recipeData,
    })
    .select("id, user_id, recipe_data, created_at")
    .single();

  if (error) {
    throw new Error(`Favoriet opslaan mislukt: ${error.message}`);
  }

  return data as FavoriteRow;
}

export async function getFavorites(): Promise<FavoriteRow[]> {
  const userId = await getCurrentUserId();
  const { data, error } = await supabase
    .from("favorites")
    .select("id, user_id, recipe_data, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Favorieten ophalen mislukt: ${error.message}`);
  }

  return (data ?? []) as FavoriteRow[];
}
