# Nanocore site

A dark, pixel-art redesign of the Livtra Nanocore pages. Plain HTML, CSS and JavaScript, with no build step.

Open `index.html` in a browser to view it. The 3D view needs a web server, for example `python3 -m http.server`; opened as a file, the page shows photos instead. Every page link stays inside this site. The firmware and manual buttons in `downloads.html` fetch Livtra's official files from Livtra's servers, so update those addresses and versions when Livtra releases new ones. The app buttons there open Livtra's Download Center or the App Store in a new tab.

- `index.html`: product page
- `tones.html`, `downloads.html`, `updates.html`, `support.html`, `privacy.html`: Nanocore pages
- `404.html`: shown for addresses that don't exist
- `style.css`: colors, type and layout for all pages
- `script.js`: product breakdown, effects picker, screen themes and gallery on the product page
- `pages.js`: filters and copy buttons on the other pages
- `model.js`: the 3D Nanocore in "Every angle", loaded when a visitor gets near it. Without WebGL the photos stay
- `vendor/three.js`: the parts of three.js r188 that `model.js` uses, bundled (MIT License)
- `img/`: product photos, 3D model artwork and screen artwork

The header and footer are repeated in each page, so change them in every file. The live site is served from the `gh-pages` branch.
