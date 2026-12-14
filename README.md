# Today's Outfit

**Live app:** https://todays-outfit.netlify.app

A quick morning outfit picker built from my own closet. It shows Toronto's forecast for the morning, noon and afternoon, and an umbrella alert when real rain is coming. **Shuffle** styles a new outfit, and the small button on each photo swaps just that piece.

Works as an installable app on iPhone and Android, including a landscape layout for a tablet mounted in the closet.

## Install on a device

- **iPhone / iPad:** open the site in **Safari**, tap **Share**, then **Add to Home Screen**.
- **Android phone / tablet:** open the site in **Chrome**, tap **⋮**, then **Install app** (or **Add to Home screen**).

Once installed it opens full-screen like a normal app, and works offline (the weather needs a connection).

## How it works

| File | What it is |
|---|---|
| `index.html` | The whole app: layout, styling rules, pitch and compliment lines, weather |
| `items.js` | Every piece in the closet: name, category, color, size, photo |
| `style.js` | Styling tags per piece: occasions, season, tone, fit, fabric, rain rules |
| `images/` | One photo per piece |
| `sw.js`, `manifest.webmanifest`, `icons/` | Make it installable and work offline |
| `serve.js` | Local preview server for development |

Outfits are scored on proportion (fitted vs. volume), color (tonal, contrast, one statement color at most), fabric contrast, shoes that suit the hem, and gold jewelry that echoes gold details. Each shuffle starts from the piece shown least, so the whole closet rotates.

Occasions: **Casual, Cozy, Work, Cute, Date** (or **Any**). On rainy days, **Dress for the rain** skips satin, velvet, suede and open shoes, and avoids long hems.

Weather comes from [Open-Meteo](https://open-meteo.com/) (free, no key).

## Adding new pieces

**In the app:** tap **＋ Add clothes** under Shuffle, take or choose a photo, give it a name, and tap its type, occasions and styling tags (the same tags as `style.js`; occasions come from the fixed list only). It joins the shuffle right away, and the next outfit shows it if it suits the current occasion. Tap **＋ Add clothes** again to change or remove pieces you added.

Pieces added in the app are saved on that device only (the photo is shrunk and kept in the browser's storage). The website, the home-screen app and the iPhone app each keep their own, so add a piece on the device where you'll use it.

**In the code** (pieces that every device gets):

1. Put the photo in `images/` (one piece per photo, no text on it).
2. Add an entry to `items.js` with a unique `id`, `name`, `category` (`top`, `bottom`, `shoes` or `accessory`), `color` and `image`.
3. Add its tags to `style.js` under the same `id` (see the key at the top of that file).
4. Push to `main`. Netlify redeploys the site automatically within a minute and installed apps update the next time they open online.

If you replace a photo but keep the same file name, bump `VERSION` in `sw.js` so devices fetch the new one.

## Run locally

```
node serve.js
```

Then open http://localhost:5178.
