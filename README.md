# 🎄 Personalized Animated Christmas Greeting Card

A luxury, static, responsive Christmas e-card web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready for instant, zero-cost hosting on **GitHub Pages**.

## ✨ Features

- **Midnight Holiday Aesthetic**: Deep navy sky backdrop with ambient winter auroras, twinkling stars, and a responsive multi-layer canvas snowfall animation.
- **Animated Christmas Tree & Fairy Lights**: Bespoke SVG Christmas tree with a pulsing Bethlehem star, glowing multi-color lights, golden garlands, ornaments, wrapped gifts, and a top festive light strand.
- **Elegant Typography**: Combines **Great Vibes** calligraphy with **Poppins** UI typography.
- **URL-Based Personalization**: Automatically encodes and decodes `name` and `message` query parameters (supporting spaces, punctuation, accents, and emojis) so any link opens straight to the personalized card.
- **One-Click Sharing**:
  - Copy personalized card link using the Clipboard API (with legacy fallback).
  - Direct **Share on WhatsApp** button with pre-formatted holiday greeting text.
  - **Create Another Card** button to reset cleanly and generate a new card.
- **Form Validation & Accessibility**: Inline validation, live character counter, quick inspiration message presets, semantic HTML landmarks, `aria-live` status updates, and `prefers-reduced-motion` support.
- **100% Static**: Zero frameworks, zero backend, zero database, and relative asset paths.

## 📁 Folder Structure

```text
christmas-card/
├── index.html   # Semantic markup, SVG Christmas tree, SEO & Open Graph tags
├── style.css    # Midnight navy & gold theme, responsive layout, keyframe animations
├── script.js    # Canvas snowfall, URL query personalization, validation, sharing
└── README.md    # Documentation and GitHub Pages deployment guide
```

## 🔗 Personalized URL Format

Open any URL with `name` and `message` query parameters to view the personalized card directly:

```text
https://YOUR-USERNAME.github.io/christmas-card/?name=Rajat&message=Have%20a%20magical%20Christmas
```

All special characters, spaces, line breaks, and emojis are safely URL-encoded and rendered via `textContent`.

## 🖥️ Local Preview

You can preview the site locally by opening `index.html` directly in a browser, or by running a lightweight local static server:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

## 🚀 GitHub Pages Deployment Steps

1. **Create a GitHub Repository**
   - Sign in to [GitHub](https://github.com) and create a new public repository (for example, `christmas-card`).

2. **Upload or Push the Files**
   - Upload `index.html`, `style.css`, `script.js`, and `README.md` to the root of your repository, or push via Git:

   ```bash
   git init
   git add index.html style.css script.js README.md
   git commit -m "Initial commit: Personalized Christmas greeting card"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/christmas-card.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Open your repository on GitHub and go to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **Deploy from a branch**.
   - Under **Branch**, choose **`main`** and folder **`/ (root)`**, then click **Save**.

4. **Visit Your Live Site**
   - Wait 1–2 minutes for GitHub Pages to finish building.
   - Your personalized Christmas card website will be live at:
     `https://YOUR-USERNAME.github.io/christmas-card/`

## 📄 License

Free to customize and use for personal or client holiday greeting projects.
