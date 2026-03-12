export const PROJECT_CONFIG = {
  SUPABASE_URL: "https://yostjdgovgnidtaaxfws.supabase.co",
  SUPABASE_ANON_KEY:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvc3RqZGdvdmduaWR0YWF4ZndzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNTE1MzgsImV4cCI6MjA4ODcyNzUzOH0.JE1vLCkwddVrzs-WuKAj3GmqGxSFalzlbHoFLS8czNQ",
  // Keep secret keys in environment variables to avoid secret scanning violations.
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? "SET_OPENAI_API_KEY_IN_ENV"
} as const;
