# Brother Workly Office: website

Static site for GitHub Pages (no build step). Served at https://whatsthatbrother.github.io/workly/.

- `index.html`: the suite page (Brother pdfly, Slidely, Docly, Sheetly).
- `pdfly/index.html`: the Brother pdfly page, with download links.
- `config.js`: **the one file to edit for a new release** (version, tag, file names).
- `assets/`: shared CSS, the EN/SQ language switch (`lang.js`), icons, screenshots.

English is the default; Albanian is the second language (the choice is remembered in the browser).
Each page keeps its texts in `window.STRINGS` at the bottom.

Publishing: Settings → Pages → Deploy from a branch → `main` / root.

Screenshots and the Brother pdfly icon come from whatsthatbrother/brother-pdfly (`docs/images/`, `assets/app-icon/`).
The Workly mark (`assets/workly.svg`) is original artwork.
