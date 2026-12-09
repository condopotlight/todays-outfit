// Styling tags for each piece, keyed by id (see items.js).
//  v        occasions it suits: casual, cozy, work, cute, date
//  s        season: warm (summer only), cold (winter only), any
//  tone     light | dark | color (a statement color; max one per outfit)
//  fab      fabric/texture word
//  fit      tops: fitted | cropped | relaxed    bottoms: full | slim | straight
//  len      bottoms: mini | midi | maxi | pants
//  shoe     knee | ankle | sneaker | flat | heel
//  onlyShoe only wear with this shoe type
//  gold     has gold hardware/details;  goldBit names them
//  rain     no = never on a rainy day (satin, velvet, suede, open shoes); hem = long hem, avoid in rain
//  glam     dressy statement piece (a Date outfit needs one)
//  sweet    playful piece: pleats, bows, ruffles, polka dots (a Cute outfit needs one)
//  hook     how the pitch names it
window.CLOSET_STYLE = {
  // ---- tops ----
  "222837131-white":    { v: ["casual", "cute"], s: "any", tone: "light", fab: "jersey", fit: "fitted", hook: "white square-neck tee" },
  "222837131-black":    { v: ["casual", "date"], s: "any", tone: "dark", fab: "jersey", fit: "fitted", hook: "black square-neck tee" },
  "222837131-charcoal": { v: ["casual"], s: "any", tone: "dark", fab: "jersey", fit: "fitted", hook: "charcoal square-neck tee" },
  "95082034-beige":     { v: ["casual", "cute"], s: "any", tone: "light", fab: "jersey", fit: "fitted", hook: "beige square-neck tee" },
  "95082034-brown":     { v: ["casual"], s: "any", tone: "dark", fab: "jersey", fit: "fitted", hook: "chocolate square-neck tee" },
  "121815387-white":    { v: ["cute", "date"], s: "any", tone: "light", fab: "rib knit", fit: "fitted", hook: "white wrap top", glam: true, sweet: true },
  "121815387-black":    { v: ["cute", "date"], s: "any", tone: "dark", fab: "rib knit", fit: "fitted", hook: "black wrap top", glam: true, sweet: true },
  "557202921":          { v: ["work", "casual"], s: "any", tone: "light", fab: "crisp cotton", fit: "relaxed", hook: "cream button-up" },
  "189654541":          { v: ["casual", "date"], s: "any", tone: "dark", fab: "jersey", fit: "fitted", hook: "off-shoulder black tee", glam: true },
  "27242751":           { v: ["date"], s: "any", tone: "dark", fab: "jersey", fit: "fitted", hook: "one-shoulder top", glam: true },
  "562546854":          { v: ["date"], s: "any", tone: "dark", fab: "fine knit", fit: "fitted", hook: "ruffle-cuff top", glam: true },
  "268574938":          { v: ["cute", "date"], s: "cold", tone: "light", fab: "rib knit", fit: "fitted", gold: true, goldBit: "gold buttons", hook: "bow knit", glam: true, sweet: true },
  "519309245":          { v: ["work", "date"], s: "any", tone: "light", fab: "satin", fit: "fitted", hook: "satin blouse", rain: "no", glam: true },
  "501599823":          { v: ["date"], s: "warm", tone: "color", fab: "satin", fit: "cropped", hook: "berry halter", colorWord: "berry", rain: "no", glam: true },
  "29417266":           { v: ["cute", "date", "casual"], s: "cold", tone: "light", fab: "velvet", fit: "cropped", hook: "velvet off-shoulder crop", rain: "no", glam: true, sweet: true },
  "530097046":          { v: ["date", "cute"], s: "warm", tone: "light", fab: "chiffon", fit: "fitted", hook: "polka-dot top", glam: true, sweet: true },
  "559564075-top":      { v: ["cozy"], s: "cold", tone: "light", fab: "plush rib", fit: "fitted", hook: "plush henley" },
  "528204807-top":      { v: ["date", "cute"], s: "warm", tone: "light", fab: "crinkle knit", fit: "fitted", gold: true, goldBit: "metal trim", hook: "bandeau", glam: true, sweet: true },
  "423648196-top":      { v: ["work", "date"], s: "any", tone: "light", fab: "crepe", fit: "fitted", hook: "crossed-collar blouse", glam: true },
  "41400882-top":       { v: ["cozy", "casual"], s: "any", tone: "light", fab: "jersey", fit: "fitted", hook: "grey fitted tee" },
  "162918171-top":      { v: ["cozy", "casual", "work"], s: "cold", tone: "light", fab: "soft knit", fit: "relaxed", hook: "cream cardigan" },
  "33768495-top":       { v: ["casual", "cute"], s: "warm", tone: "light", fab: "rib cotton", fit: "cropped", hook: "white tank", sweet: true },
  "59746827-top":       { v: ["date"], s: "any", tone: "dark", fab: "textured crepe", fit: "fitted", hook: "asymmetric top", glam: true },

  // ---- bottoms ----
  "28164092":           { v: ["work", "casual", "date"], s: "any", tone: "dark", fab: "pleats", fit: "full", len: "maxi", hook: "black pleated maxi", rain: "hem" },
  "25098015":           { v: ["date", "casual"], s: "any", tone: "dark", fab: "rib knit", fit: "slim", len: "maxi", hook: "slit maxi skirt", rain: "hem", glam: true },
  "51978296":           { v: ["date", "work"], s: "any", tone: "light", fab: "satin", fit: "slim", len: "maxi", hook: "satin mermaid skirt", rain: "no", glam: true },
  "53414981":           { v: ["work", "cute", "date"], s: "any", tone: "light", fab: "pleats", fit: "full", len: "maxi", hook: "cream pleated skirt", rain: "hem", sweet: true },
  "128052022":          { v: ["work", "date", "cute"], s: "any", tone: "color", fab: "satin", fit: "slim", len: "midi", hook: "sage satin midi", colorWord: "sage", rain: "no", glam: true, sweet: true },
  "27573325":           { v: ["work", "casual"], s: "any", tone: "light", fab: "tailoring", fit: "straight", len: "pants", hook: "straight-leg trousers" },
  "46745371":           { v: ["cute", "casual"], s: "any", tone: "light", fab: "pleats", fit: "full", len: "mini", hook: "pleated mini", sweet: true },
  "559564075-bottom":   { v: ["cozy"], s: "cold", tone: "light", fab: "plush rib", fit: "full", len: "pants", hook: "plush wide-legs", rain: "hem" },
  "528204807-bottom":   { v: ["casual", "date"], s: "any", tone: "light", fab: "crinkle knit", fit: "full", len: "pants", hook: "textured wide-legs", rain: "hem" },
  "423648196-bottom":   { v: ["work", "date"], s: "any", tone: "light", fab: "crepe", fit: "straight", len: "pants", hook: "tailored trousers" },
  "41400882-bottom":    { v: ["cozy", "casual"], s: "any", tone: "light", fab: "jersey", fit: "full", len: "pants", onlyShoe: "sneaker", hook: "grey joggers" },
  "162918171-bottom":   { v: ["cozy", "casual"], s: "cold", tone: "light", fab: "soft knit", fit: "full", len: "pants", hook: "ribbed knit trousers", rain: "hem" },
  "33768495-bottom":    { v: ["casual", "cute", "date"], s: "any", tone: "light", fab: "pleats", fit: "full", len: "maxi", hook: "white pleated maxi", rain: "hem", sweet: true },
  "59746827-bottom":    { v: ["work", "date", "casual"], s: "any", tone: "dark", fab: "textured crepe", fit: "full", len: "pants", hook: "black wide-legs", rain: "hem" },

  // ---- shoes ----
  "44149157":  { v: ["date", "cute", "casual"], s: "cold", tone: "dark", shoe: "knee", hook: "knee boots", rain: "no", glam: true },
  "21061294":  { v: ["work", "date", "casual"], s: "any", tone: "dark", shoe: "ankle", hook: "pointed ankle boots", rain: "no" },
  "112536070": { v: ["work", "casual", "date"], s: "cold", tone: "dark", shoe: "ankle", gold: true, goldBit: "boot buckles", hook: "buckle boots" },
  "583863126": { v: ["casual", "cozy", "cute"], s: "any", tone: "light", shoe: "sneaker", hook: "white sneakers" },
  "39614826":  { v: ["cute", "casual"], s: "warm", tone: "color", shoe: "flat", hook: "red flats", colorWord: "red", rain: "no", sweet: true },
  "534454197": { v: ["date"], s: "warm", tone: "dark", shoe: "heel", hook: "metal-heel mules", rain: "no", glam: true },

  // ---- accessories ----
  "58959217":  { v: ["casual", "cozy", "work", "cute", "date"], s: "any", gold: true, hook: "gold ring" },
  "158114159": { v: ["work", "casual", "cute"], s: "any", gold: true, hook: "green-dial watch" },
  "529941115": { v: ["date", "work"], s: "any", gold: true, hook: "snake watch" },
  "455387694": { v: ["work", "casual", "cozy"], s: "any", gold: true, hook: "classic gold watch" },
};
