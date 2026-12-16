# Flacko Archive

An unofficial A$AP Rocky album guide built with Expo, React Native, and React Native Web. Browse five album eras and open an album file for its tracklist and facts.

## Run locally

```sh
npm install
npm run start:phone
```

Scan the QR code with Expo Go. To run the app in a browser during development:

```sh
npm run web
```

## Build and upload the website

Create a production-ready static website:

```sh
npm install
npm run build:web
```

This creates the `dist` folder. Upload the **contents** of `dist` (including `index.html` and the `assets` folder) to your hosting provider's web root, often named `public_html`, `www`, or `htdocs`. Then open your domain in a browser. The hosting provider must serve static HTML, JavaScript, and asset files; no Node.js server is needed.

Re-run `npm run build:web` and upload the new `dist` contents whenever you update the app.

The app can also run in an iOS Simulator or Android emulator with `npm run ios` and `npm run android`.

This is a fan-made project and is not affiliated with A$AP Rocky or his label.
