# ✨ Celebria Studio — Universal Festival & Celebration E-Card Maker

A commercial-grade, 100% static **Universal Festival & Celebration Greeting Card Platform** built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Supports **23 occasions** (12 festivals + 11 personal celebrations), **3 distinct card design templates**, bespoke animated SVG artwork, multi-mode canvas particle effects, URL-based personalization, WhatsApp sharing, native Web Share API, and high-resolution PNG export.

Zero backend, zero database, and zero paid APIs — compatible with both **Vercel** and **GitHub Pages**.

---

## 🎉 Supported Occasions (23 Total)

### Festivals (12)
1. **Christmas** — Snowfall, glowing animated Christmas tree, golden fairy lights
2. **New Year's** — Animated fireworks, midnight clock medallion, champagne gold sparkles
3. **Diwali** — Glowing brass diya, flickering flame, rotating rangoli mandala, warm embers
4. **Eid al-Adha** — Crescent moon, hanging brass fanoos lantern, Islamic geometric star lattice
5. **Chinese New Year** — Twin glowing vermilion silk lanterns, auspicious gold tassels
6. **Easter** — Hand-painted pastel eggs, spring botanical wreath, drifting petals
7. **Hanukkah** — 9-branch golden Hanukkiah menorah, flickering candle flames, sapphire night
8. **Halloween** — Carved glowing jack-o'-lantern, gliding bats, twilight mist
9. **Thanksgiving** — Harvest pumpkin & autumn leaves, drifting maple foliage
10. **St. Patrick's Day** — Four-leaf shamrock crest, rainbow arc, lucky gold clovers
11. **Passover** — Ceremonial Seder plate & Kiddush goblet, starry spring twilight
12. **Independence Day** — Firework starburst crest, liberty star, flowing ribbons

### Personal Celebrations (11)
13. **Birthday** — Multi-tier celebration cake, flickering candles, balloons & confetti
14. **Anniversary** — Intertwined golden rings inside a floral heart frame
15. **Wedding** — Botanical floral arch, champagne gold rings & drifting petals
16. **Valentine's Day** — Luminous layered crimson heart, rose aura & floating hearts
17. **Mother's Day** — Blooming rose bouquet & warm blush sparkles
18. **Father's Day** — Guiding compass crest & refined navy/gold ribbon
19. **Friendship Day** — Interlocking sunburst rings, warm teal & cheerful confetti
20. **Congratulations** — Golden trophy emblem & celebratory confetti
21. **Get Well Soon** — Warm rising sun, healing botanicals & soothing light orbs
22. **Thank You** — Wax-sealed gratitude letter & botanical sprigs
23. **Veterans Day** — Golden laurel wreath, honor star & dignified ribbons

---

## 🎨 Available Card Templates (3 per Occasion)

1. **Classic (`classic` — Classic Heirloom)** — Two-column horizontal luxury layout (artwork stage + calligraphic greeting) with double-gold corner filigree.
2. **Premium (`premium` — Premium Royal)** — Centered ceremonial vertical layout with double borders, arched halo stage, framed message block, and ribbon seal.
3. **Modern (`modern` — Modern Editorial)** — Asymmetric editorial layout with left-aligned bold typography, accent bar message block, and right-aligned floating illustration.

---

## 📁 Project Folder Structure

```text
new year/
├── index.html               # Semantic HTML5 shell, SEO/OG tags, homepage, wizard & card view
├── css/
│   ├── style.css            # Design tokens, dynamic theme variables, 3 templates & components
│   ├── animations.css       # Keyframes, SVG light/flame/star animations & reduced-motion rules
│   └── responsive.css       # Mobile-first breakpoints (375px, 390px, 768px, 1366px, 1920px+)
├── js/
│   ├── occasions.js         # Extensible registry of 23 occasions, palettes, presets & SVG artwork
│   ├── templates.js         # Classic, Premium & Modern template definitions
│   ├── animations.js        # 12-mode canvas particle engine, starfield & festive fairy garland
│   ├── card-generator.js    # Safe DOM card renderer & theme binder
│   ├── sharing.js           # URL builder, Clipboard API, WhatsApp, Web Share API & PNG export
│   └── app.js               # Homepage, search/filter, 5-step wizard & URL state controller
├── README.md                # Documentation & deployment guide
└── .gitignore
```

---

## 🔗 Shareable URL Format

Open any URL with query parameters to render the animated personalized card automatically:

```text
https://yourwebsite.com/?occasion=diwali&template=premium&name=Rajat&message=Happy%20Diwali&from=Friends
```

**Backwards-compatible Christmas links** (without `occasion`) automatically default to `occasion=christmas` and `template=classic`:

```text
https://yourwebsite.com/?name=Rajat&message=Have%20a%20magical%20Christmas
```

---

## 🖥️ Local Preview

```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```

Visit `http://localhost:8080` in your browser.

---

## ▲ Vercel Deployment Instructions

1. Push your project files to a GitHub, GitLab, or Bitbucket repository.
2. Log in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Keep **Framework Preset** as **Other** (no build command or output directory override needed — static root `./`).
5. Click **Deploy**. Your site will be live on `https://your-project.vercel.app/` within seconds.

---

## 🚀 GitHub Pages Deployment Instructions

1. Push `index.html`, `css/`, `js/`, `README.md`, and `.gitignore` to the `main` branch of a public GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Upgrade to Universal Festival & Celebration E-Card Platform"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Once built, open `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

---

## ➕ Adding New Occasions

To add a new occasion in `js/occasions.js`:
1. Add a new SVG illustration branch inside `buildArtwork(id, p)`.
2. Append an occasion object to the `OCCASIONS` array with `id`, `name`, `category`, `headline`, `particleMode`, `palette`, `presets`, and `keywords`.
All homepage grids, search filters, studio steps, templates, PNG exports, and shareable URLs update automatically.
