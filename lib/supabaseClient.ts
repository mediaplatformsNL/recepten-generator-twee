import { createClient } from "@supabase/supabase-js";
import { PROJECT_CONFIG } from "./projectConfig";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? PROJECT_CONFIG.SUPABASE_URL;
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? PROJECT_CONFIG.SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
