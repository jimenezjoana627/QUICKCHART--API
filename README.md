# QuickChart Builder (HTML/CSS/JS)

Interactive single-page UI that builds Chart.js configs and renders them via the QuickChart image API.

## Features
- Pick chart type and canvas size; default config is a radar chart.
- Toggleable Chart.js config editor (hidden by default) to adjust labels, datasets, and options.
- Live render through the QuickChart endpoint, using a generated `https://quickchart.io/chart?...` URL.
- Colorful, glassy UI with responsive layout.

## Project Structure
- `index.html` – page markup and controls.
- `styles.css` – visual styling/theme.
- `app.js` – logic to build QuickChart URLs and update the preview.

## Getting Started
1) Clone or download this folder.  
2) Open `index.html` in your browser (no build step needed).

## Installation (offline use)
1) Download or clone the repo:  
   `git clone <repo-url>`  
   or hit “Download ZIP” and extract.  
2) Open the project folder.  
3) Double-click `index.html` to launch in your browser.  
   - No server, Node, or build tools are required.  
   - If you prefer a local server, you can run `npx serve .` (optional).

## Run the project
- Easiest: open `index.html` directly in your browser.  
- Optional local server (prevents some browser CORS quirks on certain setups):
  - Install serve if needed: `npm install -g serve`
  - From the project root: `serve .`
  - Open the shown localhost URL.

## How It Works
- The script parses the textarea config, forces the selected `type`, then URL-encodes it and sets the image `src` to `https://quickchart.io/chart?width=...&height=...&chart=...`.
- The config editor is hidden initially; click “Show config” to edit and re-render.
- The generated URL element is also hidden to keep the page clean.

## Editing the Chart
1) Click “Show config”.  
2) Modify labels, datasets, or options (valid Chart.js object syntax).  
3) Hit “Render Chart” to refresh the preview.

## Notes
- QuickChart renders any Chart.js configuration; see docs at [quickchart.io](https://quickchart.io/).  
- Ensure your config is valid JavaScript/JSON-like object notation. Invalid input will display an error message.

