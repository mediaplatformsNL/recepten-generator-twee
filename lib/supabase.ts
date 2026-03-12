import { createClient } from "@supabase/supabase-js";
import { PROJECT_CONFIG } from "./projectConfig";

export const supabase = createClient(
  PROJECT_CONFIG.SUPABASE_URL,
  PROJECT_CONFIG.SUPABASE_ANON_KEY,
);
