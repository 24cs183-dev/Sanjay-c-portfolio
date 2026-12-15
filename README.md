# Sanjay C – Portfolio Website

Static portfolio (HTML, CSS, JavaScript). No build step or dependencies.

## Structure
```
index.html        page content
css/style.css     all styling
js/main.js        interactions (menu, animations, filters, form)
assets/           profile.jpg, favicon.png
resume.pdf        ADD YOUR RESUME HERE (exact name)
.nojekyll
```

## Run locally
Open `index.html` in a browser, or run `python -m http.server` in this folder and visit http://localhost:8000.

## Replace photo / resume
- Photo: replace `assets/profile.jpg` (square, about 600x600) keeping the same name.
- Resume: add your PDF as `resume.pdf` in the main folder. Both Download Resume buttons use it.

## Deploy on GitHub Pages
1. Create a repo, e.g. `24cs183-dev.github.io` (site at https://24cs183-dev.github.io) or `portfolio`.
2. Upload all files in this folder (Add file → Upload files), then Commit.
3. Settings → Pages → Source: Deploy from a branch → `main` / root → Save.
4. Wait about a minute and open your Pages URL.

## Add project links
In `index.html`, replace `GitHub link: coming soon` with `<a href="YOUR-REPO-URL" target="_blank" rel="noopener">GitHub repo</a>`.

## Add NCC details
Find the comment `ADD YOUR OWN NCC DETAILS HERE` in `index.html` and add a card with your wing, years, camps or certificate only once confirmed.

## Contact form
The form opens the visitor's email app with the message pre-filled. For direct delivery, connect a service such as Formspree and set the form's `action`.
