# Remotion video

Welcome to the Ocean Notes video project powered by Remotion.

## Commands

Install dependencies:
```bash
npm i
```

Start the Remotion Studio (preview on port 3000):
```bash
npm run dev
```

Render the main Notes Showcase video (1080p, ~37s, 30fps):
```bash
# Render to MP4 (H.264) using the default entry (src/index.ts) and composition id
npx remotion render src/index.ts NotesShowcase out/ocean-notes.mp4
```

Bundle the project (optional):
```bash
npm run build
```

Upgrade Remotion:
```bash
npx remotion upgrade
```

## Composition details

- Composition ID: `NotesShowcase`
- Resolution: 1920x1080
- FPS: 30
- Duration: 1110 frames (~37 seconds)
- Theme: Ocean Professional
- Sequence order:
  1. Intro (logo/title)
  2. App bar reveal
  3. Notes grid showcase
  4. Add note (modal)
  5. Edit note highlight
  6. Search and filter accent
  7. Delete and undo
  8. Outro with CTA

No external APIs or special environment variables are required. The preview should run on port 3000 by default.

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
