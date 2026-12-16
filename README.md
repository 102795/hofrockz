# Flacko Archive

An unofficial A$AP Rocky album guide built with Expo, React Native, and React Native Web. Browse five album eras, open an album file for its tracklist and fun facts about each album

## Run locally

```sh
npm install
npm run start:phone
```

then scan the qr code. Make sure u are logged into the same expo go account on your pc and phone

## if u want to run it on the web use this command in terminal instead (easier n faster)

```sh
`npm run web`.
```

The app can also run in an iOS Simulator or Android emulator with `npm run ios` and `npm run android`.

## Publiceren op je eigen server

Maak op je computer een website-ZIP:

```sh
npm install
npm run build:web:zip
```

Dit maakt `flacko-archive-web.zip` in de projectmap. Upload die ZIP naar de webroot van je server (bijvoorbeeld `public_html`) en pak hem daar uit. `index.html` moet direct in die map staan. Daarna is de app bereikbaar via je domein; bezoekers hoeven niets te installeren. Er zijn geen speciale serverinstellingen nodig.

Na wijzigingen maak je met `npm run build:web:zip` een nieuwe ZIP en upload je die opnieuw. De Expo-developmentserver is niet nodig op je productieserver.


This is a fan-made project and is not affiliated with A$AP Rocky or his label.
