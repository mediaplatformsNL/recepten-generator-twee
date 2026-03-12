# recepten-generator-twee

Next.js project met Supabase-auth en favorietenopslag voor recepten.

## Features

- Inloggen/registreren met Supabase Auth
- Recepten markeren als favoriet via UI-knoppen
- Favorieten ophalen per ingelogde gebruiker
- Supabase migratie voor tabel `favorites`

## Database migratie

Voer de SQL in `supabase/migrations/20260312143000_create_favorites_table.sql` uit op je Supabase project.

De tabel `public.favorites` bevat:

- `id` (uuid, primary key)
- `user_id` (uuid, foreign key naar `auth.users.id`)
- `recipe_data` (jsonb)
- `created_at` (timestamptz)

Inclusief:

- index op `(user_id, created_at desc)`
- RLS policies voor select/insert op eigen records

## Configuratie

In code zijn fallback-waarden ingesteld voor:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY` (server-side, standaard leeg)

Je kunt deze overschrijven via `.env.local`.

## Starten

```bash
npm install
npm run dev
```
