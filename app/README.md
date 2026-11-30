# Beyond the Room phone app

The app is the website's tools, packaged with [Capacitor](https://capacitorjs.com). There is one set of tools: edit them on the website (`../tools/`), then rebuild the app. Nothing is collected, in the app or on the site.

What's already done (no Mac needed):

- `ios/` and `android/` projects are generated and committed, with these plugins: vibration (Haptics), reminders (Local Notifications), save to Photos (Media), share sheet (Share, Filesystem), printing (Printer), read aloud (Text to Speech), and links (App).
- `../assets/app-bridge.js` switches the website's actions to native ones inside the app. On the website it does nothing extra except the optional Voice guide and Vibration switches in breathing tools.
  - Print or Save as PDF → the phone's print sheet
  - Download a card → saves to Photos
  - Calendar reminder file → real reminders on the phone
  - Share → the phone's share sheet
  - A therapist link to `beyondtheroomtherapy.com/tools/...` → opens that tool in the app (after the link setup below)
- An app home screen (built by `scripts/build-www.mjs`). Which tools it lists is set in `app.config.json`: `"show": "focus"` lists the six focus tools; `"show": "all"` lists all of them. All tools are bundled either way.
- iPhone permission text for saving to Photos, and Android permissions for reminders and vibration.
- App icons and splash screens, already placed in both projects. (Source images are in `assets/`; run `npm run icons` only if you change them.)

## One-time setup on the Mac

1. Install **Xcode** from the Mac App Store, open it once, and accept the license.
2. Install **Node.js** (LTS) from nodejs.org.
3. For Android, install **Android Studio**.
4. In Terminal:

   ```bash
   git clone https://github.com/woohaa98/beyond-the-room.git
   cd beyond-the-room/app
   npm install
   npm run ios        # builds, syncs, and opens Xcode
   ```

5. In Xcode: select the **App** target → **Signing & Capabilities** → choose your Apple Developer **Team**. Plug in your iPhone, pick it at the top, and press ▶ Run.

## Every time the tools change

```bash
cd beyond-the-room && git pull
cd app && npm run sync     # copies the latest tools into the app
```

Then Run again in Xcode (or Android Studio). Store updates go through review, usually a day or two.

## Checklist before the first TestFlight build

- [ ] Run on a real iPhone. Try in each focus tool:
  - [ ] Ride the Wave, Meet the Feeling, Self-Compassion Break: turn on Vibration and Voice guide; feel and hear the breathing cues
  - [ ] Worry Time: set a worry time, tap "Add a daily worry time" → allow notifications → a reminder arrives at that time
  - [ ] Small Steps: set a reminder; Self-Compassion Break or Road Not Taken: Save as Photo → Download → check Photos
  - [ ] Print or Save as PDF opens the print sheet; Email It opens Mail; the 988 link offers to call
  - [ ] Airplane mode: everything still works
- [ ] Version and build number in Xcode (General tab)
- [ ] App Store Connect: create the app, paste the listing from `STORE_LISTING.md`, privacy answers ("Data Not Collected"), age rating, screenshots
- [ ] Archive in Xcode (Product → Archive) → Distribute → TestFlight → invite pilot therapists

## Therapist links that open the app (later)

Needs your Apple Team ID and the Android signing fingerprint, so it waits until the developer accounts exist.

1. **iPhone:** in Xcode → Signing & Capabilities → **+ Capability → Associated Domains** → add `applinks:beyondtheroomtherapy.com`. Copy `universal-links/apple-app-site-association.template.json` to the website as `.well-known/apple-app-site-association` (no file extension) with `TEAM_ID` replaced.
2. **Android:** copy `universal-links/assetlinks.template.json` to the website as `.well-known/assetlinks.json` with the SHA-256 fingerprint from Play Console → App signing.
3. The website needs a `_config.yml` line so GitHub Pages serves `.well-known`: `include: [".well-known"]`.

Until then, therapist links simply open the website, which still works.

## Privacy

The app keeps the website's guardrails (see `../CLAUDE.md`): no accounts, analytics, crash reporting, or network calls with what people type. Don't add SDKs for analytics, ads, or crash reporting. Saved progress stays in the app on the phone; Erase my answers works the same. The offline copy (`sw.js`) is for the website only and isn't used in the app.
