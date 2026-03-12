export const projectConfig = {
  supabaseUrl: "https://yostjdgovgnidtaaxfws.supabase.co",
  supabaseAnonKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlvc3RqZGdvdmduaWR0YWF4ZndzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNTE1MzgsImV4cCI6MjA4ODcyNzUzOH0.JE1vLCkwddVrzs-WuKAj3GmqGxSFalzlbHoFLS8czNQ",
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
} as const;

export const maskedConfig = {
  supabaseUrl: projectConfig.supabaseUrl,
  supabaseKeyPreview: `${projectConfig.supabaseAnonKey.slice(0, 16)}...`,
  openaiConfigured: projectConfig.openaiApiKey.length > 0,
};
