# A Little Christmas For You

A warm, responsive, fully interactive Christmas experience built with Next.js, TypeScript and Lucide icons.

## Features

- Animated welcome and Christmas village
- Editable personal letter and "Open when" letters
- Six persistent gift reveals
- Interactive Christmas tree decorations
- Four touch-friendly mini-games
- External playlist links through official music services
- Final Christmas surprise
- Local progress persistence
- Reduced-motion support and keyboard-friendly controls

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customise content

Edit `src/content/christmas.ts`. This central file contains the welcome copy, main letter, open-when letters, gifts, tree message, quiz questions, playlist, and final letter.

## Playlist

Set `personalContent.music.playlistUrl` and `personalContent.music.embedUrl` in `src/content/christmas.ts` to the YouTube playlist link and embed URL.

The app embeds the playlist through YouTube and also provides an external open-button. Playback is handled by YouTube.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import it in Vercel.
3. Select Next.js as the framework.
4. Use the default build settings.
5. Deploy.

No environment variables or secrets are required.
