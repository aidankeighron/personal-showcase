# Personal Showcase

- Default branch is `master`. This repo is public: no keys, tokens or private app details in it.
- APKs come from `.github/workflows/build-apk.yml` (Build button in Midnight Runs); it bumps the patch in `package.json`. Don't build in a session.
- Check before pushing: `npx tsc --noEmit`, `npm run lint`.
- Theme: `util/theme.ts`. Icon PNGs in `assets/images` are exports, don't hand-edit them.
- UI screenshots: `npx expo export -p web` and serve `dist` (video thumbnails and orientation do not work on web).
