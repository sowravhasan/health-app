# HealthCalcPro

Next.js static site for https://healthcalcpro.netlify.app/. Use Node 24. Run from the project root.

```
npm ci
npm test
npm run build
node scripts/test.mjs --export
```

Use npm run dev for local editing. The production output is out/. For a Git-based Netlify build, commit this project including netlify.toml. For a manual deploy, unpack the separate Netlify archive and drag the folder containing index.html into Netlify. A plain local file preview cannot resolve root-relative assets.

## Editing

- lib/data.mjs defines tools, field constraints, calculation methods and reference links. Add a regression fixture in scripts/test.mjs when adding a tool. Check reference formulas independently before publishing.
- lib/guides.mjs holds one pipe-delimited guide per line. Keep paths stable. Each guide has an example, action and associated tool.
- lib/catalog.mjs controls topic collections, site information and route inventory. pages/[[...slug]].js renders static pages. components/Calculator.js handles user inputs.
- scripts/seo.mjs regenerates sitemap, RSS, robots and Netlify redirects during build. Edit the generator instead of the generated files. public/_headers sets static caching and response headers.
- migration.csv lists the original HTML paths. The two verification files remain unchanged. Keep the same domain. For a domain change update the site constant, tests, search verification and redirects.

## Release checklist

Review medical wording and calculations with a qualified professional. The RFM estimate and historical Devine estimate do not reproduce every legacy method. The homepage focuses on adult BMI. Energy and macro calculations have separate pages. The guides are short practical explainers. Ad scripts are disabled. Verify publisher details, contact and privacy text before enabling any third-party software.

On a Netlify preview check legacy .html redirects, extensionless paths, canonical destinations, HTTP 404 behavior and mobile performance. After production release submit /sitemap.xml and inspect the homepage, /tools/ and previously visible articles in Search Console. Compare equivalent date ranges by page and query. Local tests cannot confirm indexing, traffic or field performance.

## Navigation, search and language update

Header and footer are in components/Chrome.js. The main content can be machine translated through the local Translator API. A saved choice overrides browser language. An installed model is required for automatic translation. The menu can start a supported model download or open Google Translate using only the public canonical URL. No IP lookup, server translation endpoint or translation script from a third party runs on load. The interface outside main, interactive results, select options and some updated labels remain English. Machine translations are not reviewed localizations. English remains canonical.

Search copy is in lib/search.mjs. Social previews are bundled in public/share. Regenerate from the project root after changing titles with python scripts/cards.py (Pillow, Liberation Serif and Node required). Verify your publisher ID and portfolio before publishing. No ads are loaded. Before enabling advertising, update disclosures to match actual partners and configure consent where required. Test the site using the production URL after publishing.

## v4 validation

Run npm test for the original and alternate numeric fixtures, input checks and BMI boundary tests. Build, run node scripts/test.mjs --export, then python scripts/check-social.py with Pillow installed to check image links, types, dimensions, uniqueness and matching OG and Twitter tags. Social cards share typography and layout. Each title is rendered into its own JPEG. These tests cover reproducible calculation examples and site structure. They do not certify medical suitability, independently validate translation quality or measure live social network caches.
