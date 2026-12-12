# Scion — site

Marketing site for Scion, the app that builds websites and React Native apps from a sentence, a voice note, or a screenshot.

- `index.html` — one page: hero, how it works, features, pricing, install, FAQ.
- `styles.css` — tokens copied from `mobile/src/theme.ts` (ink & chalk, emerald for status only), dark by default with a light theme.
- `app.js` — theme switch, mobile menu, one-open-at-a-time FAQ, download size.
- `scion.apk` — the current Android build served by the download button.

No dependencies, no build step. Open `index.html` or serve the folder.

## Theme

Colours are read from CSS variables in `styles.css`. Change them there and both themes follow; the mark is the same diamond used by the app.

## Deploy

GitHub Pages, `main` branch, root. Push and it is live.
