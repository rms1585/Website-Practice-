# Nanocore site

A dark, pixel-art redesign of the Livtra Nanocore pages. Plain HTML, CSS and JavaScript, with no build step.

Open `index.html` in a browser to view it. Every page link stays inside this site. The firmware and manual buttons in `downloads.html` fetch Livtra's official files from Livtra's servers, so update those addresses and versions when Livtra releases new ones. The app buttons there open Livtra's Download Center or the App Store in a new tab.

- `index.html`: product page
- `tones.html`, `downloads.html`, `updates.html`, `support.html`, `privacy.html`: Nanocore pages
- `404.html`: shown for addresses that don't exist
- `style.css`: colors, type and layout for all pages
- `script.js`: product breakdown, effects picker, screen themes and gallery on the product page
- `pages.js`: filters and copy buttons on the other pages
- `img/`: product photos and screen artwork

The header and footer are repeated in each page, so change them in every file. The live site is served from the `gh-pages` branch.
