# Brother Workly Office: website

Static site for GitHub Pages (no build step). Served at https://whatsthatbrother.github.io/workly/.

- `index.html`: the suite page (Brother Pdfly, Slidely, Docly, Sheetly).
- `pdfly/index.html`: the Brother Pdfly page, with download links.
- `config.js`: **the one file to edit for a new release** (version, tag, file names).
- `assets/`: shared CSS (`site.css`), the EN/SQ language switch (`lang.js`), icons, screenshots, fonts.
- `assets/fonts/`: Plus Jakarta Sans and Instrument Serif (SIL OFL 1.1, licences beside them), served from this site so visitors make no requests to Google.

English is the default; Albanian is the second language (the choice is remembered in the browser).
Each page keeps its texts in `window.STRINGS` at the bottom.

Publishing: Settings → Pages → Deploy from a branch → `main` / root.

Screenshots and the Brother Pdfly icon come from whatsthatbrother/brother-pdfly (`docs/images/`, `assets/app-icon/`).
The Workly mark (`assets/workly.svg`) is original artwork.
