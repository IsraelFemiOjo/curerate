# CureRate

Check any disease: cure status, numbers for Nigeria and where the research stands.

## Run it on your laptop

1. Install Node.js (LTS) and VS Code.
2. Open this folder in VS Code, then open the terminal (View > Terminal).
3. Run `npm install` once.
4. Run `npm run dev` and open http://localhost:3000

Save any file and the page updates by itself.

## Where things are

| File | What it does |
| --- | --- |
| `app/globals.css` | All colours, fonts and spacing. The design settings are at the top. |
| `app/layout.js` | Top bar and footer, shared by every page. |
| `app/page.js` | Home page. |
| `app/conditions/[slug]/page.js` | The template for every condition page. |
| `data/conditions.js` | All the content and figures, with sources. |
| `components/StatusChip.js` | The coloured status label. |
| `scripts/fetch-trials.mjs` | Downloads trial data from ClinicalTrials.gov into `data/trials/`. |
| `scripts/fetch-papers.mjs` | Finds the newest PubMed papers into `data/papers/`. |
| `.github/workflows/update-and-deploy.yml` | Runs the script every day, then rebuilds and publishes the site. |
