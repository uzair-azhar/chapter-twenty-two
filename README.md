# UNZELA — Chapter 22

A handmade-style birthday scrapbook. Plain HTML, CSS and JavaScript. No build step, no backend.

## 1. Preview locally
Open a terminal in this folder and run `python3 -m http.server 8000`, then visit `http://localhost:8000` in your browser. (Opening `index.html` by double-click also works, but a local server behaves like GitHub Pages.)

## 2. Edit the writing
Open `content.js`. Every heading, paragraph, caption, reason, hidden-heart message, secret message and photo description is there. Replace each `[EDIT]` placeholder. Use backticks for long text; a blank line starts a new paragraph. Do not edit `index.html` or `script.js`. Keep exactly 22 reasons, 5 hidden hearts and 10 photos.

## 3. Replace the ten photos
Put your images in `assets/photos/` named `photo01.jpg` … `photo10.jpg` (same names, or change the paths in `content.js`). Order: 01 birthday portrait · 02 friendship · 03 September outing · 04 Mocca · 05 Costa · 06 first moments · 07–08 Sushi Bowl · 09 main letter · 10 secret envelope. Tip: resize to about 1600px on the long edge and keep each file under ~400 KB. Update each `alt` description in `content.js`. Missing photos show a tidy placeholder.

## 4. Add the music
Save your audio as `assets/audio/music.mp3` (looping background song) and `assets/audio/paper.mp3` (a short paper-rustle sound). Only publish music you have permission to use. Missing files are skipped silently. Browsers may block autoplay; music then starts when she taps the ribbon.

## 5. Create a GitHub repository
Sign in at github.com → **New repository** → name it (e.g. `unzela-birthday`) → Public → Create.

## 6. Upload the files
On the new repository page choose **uploading an existing file**. Drag in the *contents* of this folder (`index.html`, `style.css`, `script.js`, `content.js`, `README.md` and the whole `assets` folder) → **Commit changes**.

## 7. Enable GitHub Pages
Repository **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.

## 8. Get the public URL
Wait 1–3 minutes and refresh the Pages settings. The address appears at the top: `https://YOUR-USERNAME.github.io/unzela-birthday/`.

## 9. Test on a phone
Open the URL on a phone (Safari and Chrome if possible). Check: ribbon opens, music plays, all photos appear, 22 envelopes open, cake candles blow out, secret envelope opens, no sideways scrolling.

## 10. Make the QR code
Use any QR generator (for example your phone's share sheet, or a free site) with the final URL. Download as PNG or SVG, print large, and scan it yourself before gifting.

## Privacy warning
GitHub Pages sites are public. Anyone with the link can see the photos, text and audio. Do not publish private or sensitive photographs without permission from everyone in them. For more privacy, avoid obvious repository names and keep the QR code to yourselves.
