# Ten Billion Vault

Ten Billion Vault, short name 10B Vault, is a personal SEO and content operating system. It stores daily routines, keyword candidates, favorite keywords, review notes, publication URLs, and performance metrics in Supabase Postgres.

## Install

```bash
npm install
```

## Environment

Create `.env.local` from `.env.local.example`.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Use only the anon key in the browser. Do not expose a Supabase service role key.

## Supabase Setup

1. Create a Supabase project.
2. Open the SQL editor.
3. Run `supabase/schema.sql`.
4. Enable email magic link auth in Supabase Auth settings.
5. Add your local and production URLs to Auth redirect URLs.

The schema enables Row Level Security on every public table. Users can select, insert, update, and delete only rows where `user_id = auth.uid()`.

## Local Run

```bash
npm run dev
```

Open `http://localhost:3000/dashboard`.

## Vercel Deploy

1. Push this project to a Git repository.
2. Import it into Vercel.
3. Add the two Supabase environment variables.
4. Deploy.
5. Add the Vercel URL to Supabase Auth redirect URLs.

## PWA

The app includes `public/manifest.json` with:

- name: Ten Billion Vault
- short_name: 10B Vault
- start_url: `/dashboard`
- display: `standalone`

On iPhone or iPad Safari, open the deployed URL, tap Share, then tap Add to Home Screen.

## CSV Backup

CSV buttons are available for:

- all keywords
- filtered keywords
- favorite keywords
- performance records

Example filenames:

- `ten-billion-vault-keywords-2026-06-02.csv`
- `ten-billion-vault-favorites-2026-06-02.csv`
- `ten-billion-vault-performance-2026-06-02.csv`

## Important Note

This MVP does not store operational data in localStorage or browser cache. Daily routines, keywords, favorites, notes, URLs, and metrics are written to Supabase DB.
