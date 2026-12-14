# Today's Outfit for iPhone

A real iPhone app (not a home-screen shortcut) that bundles the web app from the repo root: same look, same outfits, same occasion tags. Everything runs from the phone, so it works with no connection; only the weather needs one.

It's a thin [Capacitor](https://capacitorjs.com/) wrapper. The app's code still lives only in `index.html`, `items.js`, `style.js` and `images/`. Nothing in here needs editing when you add pieces.

## Get the app (no Mac needed)

GitHub builds the app on a cloud Mac every time something in the app changes on `main`.

1. Open the repo on GitHub, go to **Actions → iPhone app**, open the newest green run, and download **Outfit-iPhone** under *Artifacts*. Unzip it to get `Outfit.ipa`.
   (To build on demand: **Actions → iPhone app → Run workflow**.)
2. On the Windows PC, install [Sideloadly](https://sideloadly.io) and the non–Microsoft Store versions of **iTunes** and **iCloud** from Apple (Sideloadly needs them to talk to the phone).
3. Plug the iPhone in with a cable and tap **Trust** on the phone.
4. Open Sideloadly, drag `Outfit.ipa` in, type your Apple ID, and press **Start**.
5. On the iPhone: **Settings → Privacy & Security → Developer Mode → On** (the phone restarts), then **Settings → General → VPN & Device Management**, tap your Apple ID and **Trust**.

The app shows up on the home screen as **Outfit**.

**Free Apple ID:** the app runs for 7 days, then needs re-signing. Plug the phone in and press Start in Sideloadly again (your outfit history is kept). Sideloadly can also refresh it automatically over Wi‑Fi while the PC is on.
**Paid Apple Developer account ($99/yr):** the app lasts a year, and can be sent through TestFlight instead. That needs signing keys added to this workflow; ask when you're ready.

## Updating the app

Push changes to `main` as usual. The website updates on its own; for the iPhone app, download the new build from Actions and install it over the old one with Sideloadly.

## Building on a Mac (optional)

```
cd ios-app
npm install
npm run sync     # copies the web app into the iOS project
npm run open     # opens Xcode; pick your team under Signing, then Run
```

Needs Node 24+ and Xcode 16+.
