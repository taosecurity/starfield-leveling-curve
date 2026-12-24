# AGENTS.md

This repository is a static GitHub Pages site with one page.

1. **Purpose.** The page gives the XP each Starfield level needs (levels 1 to 1,000), the formula the game uses, and the level badge for levels 1 to 326. Use it to answer "how much XP does level N need?" or "what does the badge for level N look like?".
2. **Files.**
   - `index.html` is the whole page. Its CSS and scripts are files in `assets/` (names end in a content hash): `leveling.*.js` draws the two charts and runs the "Jump to level" box, `spy.*.js` lights the menu link of the section in view, `menu-toggle.*.js` adds the button that hides the menu, and `kit.*.js` runs the Copy buttons on any command blocks. The chart data is a JSON block inside `index.html`. It loads nothing from other sites.
   - `sitekit.json` lists the built files and the page's security policy (written by the build).
   - `starfield-xp-curve.csv` is the data, one row per level. Columns: `Level`, `XP to the next level`, `Total XP on reaching this level`, `Step from the level before`, `Seen in the game` (a value someone saw in the game, where there is one), `Badge` (`screenshot`, `built`, or empty past 326).
   - `badges/level-NNN.png` is the badge for level NNN (zero-padded to three digits, 001 to 326).
   - `layers/` holds the badge layers: 20 `bg-NN.png` backgrounds (hundreds), 10 `stripes-N.png` (tens) and 10 `stars-N.png` (units).
   - `preview.png` is the picture that apps show when someone shares a link to the site. The page's `og:image` tag names it.
   - `.nojekyll` makes GitHub Pages serve the files as they are.
3. **Common tasks.**
   - Read one level's numbers: `grep "^100," starfield-xp-curve.csv` prints `100,10710,479365,145,,screenshot`.
   - Compute a level yourself: step(L) = 5 × round(75 ^ (1 + 0.0015 × L) / 5), next(1) = 200, and next(L) = next(L-1) + step(L). The page's "How the game works it out" section has the details.
4. **Limits.** Nothing here runs a program or changes game files. The files are generated, so a hand edit here would be overwritten: to report a mistake, open a GitHub issue that names the level or section and says what is wrong. The badge images are Bethesda's art, credited to the Steam guide authors in README.md, and are not under the MIT license.
