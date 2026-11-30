BESOUND Web v1.2 — Golden Dusk

Website companion untuk aplikasi Android BESOUND. Android BESOUND v1.7.0 digunakan sebagai referensi visual dan fitur. Source Android tidak diubah.

Features

- Golden Dusk responsive interface.
- Mobile bottom navigation: Home, Playlist, Library, Profile.
- Bei Song catalog dari Supabase.
- Global Music search dan playback menggunakan Audius.
- Mini-player, playback progress, next/previous, favorites, lyrics overlay.
- Profile authentication melalui Supabase.
- Admin BEI SONG dengan tab Upload, Katalog, dan Lirik.
- Upload audio dan cover ke Supabase Storage.

Environment Variables (Vercel)

- "NEXT_PUBLIC_SUPABASE_URL"
- "NEXT_PUBLIC_SUPABASE_ANON_KEY"

Gunakan Supabase publishable/anon key. Jangan gunakan service-role secret di browser.

Backend Requirements

- Supabase project harus aktif.
- Storage bucket "music" harus tersedia.
- Supabase Auth harus mengizinkan akun admin.
- RLS harus membatasi perubahan katalog dan upload hanya untuk admin.
- Tabel "songs" membutuhkan kolom "id", "title", "artist", "audio_url", "cover_url", "lyrics", dan "created_at".

Install and Build

npm install
npm run build
npm start

Android BESOUND v1.7.0 tetap menjadi project terpisah dan tidak diubah.
