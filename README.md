# Your Thinktank — Static Website

This is the static website scaffold for the Institute for Strategic Geoeconomics.

Files in this folder:
- `index.html`
- `styles.css`
- `script.js`
- `.github/workflows/deploy.yml` (GitHub Pages deploy action)

Preview locally:

```bash
cd "C:\Users\Public\thinktank"
python -m http.server 8000
# then open http://localhost:8000
```

Contact form setup (Formspree):
- Sign up at https://formspree.io and create a new form to receive a form ID.
- Replace the placeholder action in `index.html` (`https://formspree.io/f/XXXXXXXX`) with your assigned form endpoint.

GitHub Pages automatic deploy:
- This repo includes `.github/workflows/deploy.yml` which publishes the repository root to the `gh-pages` branch whenever you push to `main`.
- To enable: push this folder to a GitHub repo, ensure the default branch is `main`, and Actions will publish to `gh-pages` automatically. Then enable GitHub Pages to serve from the `gh-pages` branch (or set repository Pages to use the `gh-pages` branch).

Alternative deployments:
- Netlify: drag-and-drop the folder in Netlify, or connect your GitHub repo. Netlify will auto-detect and deploy.
- Vercel: connect the repo and deploy; configure the project to serve static files from the root.

Form alternatives:
- Netlify Forms: remove Formspree action and add `data-netlify="true"` to the `<form>` element; this requires deploying to Netlify.
- Formspree/Formspark/FormSubmit: choose whichever service you prefer; update `index.html` accordingly.

If you'd like, I can:
- Add your logo file and adjust branding colors.
- Replace the Formspree placeholder with a live form endpoint if you provide the Formspree form ID.
- Create a GitHub repository and push these files (I will need your confirmation and repo name).

