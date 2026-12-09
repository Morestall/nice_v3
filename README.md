# NiCE AI-native benchmarking concept — version 3

This is a small static website with no build step or external dependencies. It keeps the NiCE-styled look and adds a one-question-at-a-time carousel. Each answer unlocks Continue; after question six, the demo shows a readiness score, synthetic peer and leader comparisons, strongest and weakest pillars, and illustrative recommendations.

## Publish on GitHub Pages

Upload the **contents** of this folder to the root of a new repository so that `index.html` is at the repository root. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select your default branch and `/(root)`, then Save. GitHub Pages will serve this `index.html` directly; there is no build or copy step.

Keep the files and `assets` folder together. You can edit `app.js`, `data.js`, `calculations.js` and `styles.css` directly in GitHub; commits to the publishing branch update the site.

## Demo assumptions

There are six questions, one per capability. The original partnership proposal defines five pillars; AI platform and infrastructure is labeled as an illustrative sixth pillar. Each answer scores 0, 35, 70 or 100, and the six scores are averaged equally. Percentiles and comparisons use 200 fictional peer profiles; the leader group is their top 20%. All data and recommendations are synthetic, not research findings.
