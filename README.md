# A Little Universe for Dibba

A responsive, bilingual, static Next.js birthday experience. Nine scenes, original piano-style soundtracks, a public-domain birthday melody performed synthetically for this project, interactive cake, gift, hearts, wish jar, envelope, flowers, and finale. No account, database, tracking, or paid API needed.

## Run locally

Install Node.js 20.9+ (Node 22 LTS recommended). Extract the ZIP, open a terminal in this directory and run:

    npm ci
    npm run dev

Visit http://localhost:3000. Start the surprise to enable music. Every interaction can also be reached through scrolling/navigation.

## Deploy to Vercel

1. Create a GitHub repository (private if preferred).
2. Upload all files in this project directory, retaining folder structure. Do not upload node_modules or .next.
3. In Vercel, select Add New > Project and import the repository.
4. Use Next.js framework preset; default build settings. The project statically exports to out/ and does not need environment variables.
5. Deploy and open the resulting URL. Anyone with the link can view it; noindex metadata is not access control.

## Edit later

- Personal texts, names, wishes and signature: components/Birthday.tsx.
- Design palette and animations: app/globals.css.
- Title/description: app/layout.tsx.
- Audio: public/audio/ (replace with same MP3 names or modify the track mapping).
- Hero photography: public/images/roses.webp.
- To create new audio, optional scripts/generate_audio.py requires Python, NumPy and ffmpeg; existing MP3s are ready to use.

## Validate

    npm run typecheck
    npm run build

The build produces a static site in out/. To preview the build, serve that directory using a static HTTP server (e.g. python -m http.server 3000 -d out).

## Credits

Hero rose photograph: generated specifically for this project. Cake, gift, jar, letter and bouquet are interactive CSS illustrations, not photorealistic 3D models. Piano and finale: original synthesized instrumental motifs; birthday tune: traditional public-domain melody, new synthetic recording. Fontsource packages ship the Great Vibes, Cormorant Garamond and Noto Serif Bengali fonts. Icons from Lucide. 
