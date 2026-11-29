# BESOUND Web (PWA)

Web companion for the existing BESOUND Android app. It keeps the Golden Dusk identity and starts on Home; login is only requested for Library/Profile account features.

## Supabase configuration

1. Create `.env.local` from `.env.example`.
2. Set `NEXT_PUBLIC_SUPABASE_URL` to the existing Supabase project URL.
3. Set `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the project's publishable/anon key. Never use a service-role or secret key in this browser app.
4. Confirm the existing `public.songs` table is readable with the project's RLS policies for the intended public catalog experience.

The app reads the existing columns used by BESOUND Android: `id,title,artist,audio_url,cover_url,lyrics` from `public.songs`.

## Run

```bash
npm install
npm run dev
```

## Deploy

Deploy this Next.js project to Vercel and add the two Supabase environment variables in Project Settings. Configure the production URL in Supabase Auth redirect/site URL settings if email auth is enabled.

## Current scope

- Home opens immediately; no mandatory landing/login page.
- Bei Song catalog reads the existing Supabase `songs` table.
- Browser audio player: play/pause, next/previous, seek.
- Login/signup modal is requested only for Library/Profile.
- Responsive mobile navigation and PWA manifest.

Not yet implemented: admin BEI SONG upload/edit/delete, full playlist CRUD, global licensed catalog provider, lyrics synchronization UI, background/lock-screen behavior validation on iOS, and end-to-end auth/RLS testing. Global Music is currently a navigation section placeholder and does not scrape or redistribute third-party music.
