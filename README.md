# GHR Translational Design Tool

A companion tool to *Growth Hormone Receptor Signaling in Cancer: Evidence and Prospects for Therapy and Prevention* (Dr. Hafez Selim, MD, PhD; Selim Medical Press).

It walks a researcher from preclinical evidence to a clinical development design for a GH–GHR axis intervention in a chosen tumor type: a translational readiness score, a model scorecard, a compartment and confounding check, a modality-by-compartment match, the combination decision tree, biomarker contexts of use, stages and endpoints, a prevention benefit–risk worksheet, and a falsification commitment. It then writes the whole thing out as a development plan in Markdown or JSON.

## Notice

© Dr. Hafez Selim. The tool is for education only. It is **not medical advice**, not clinical decision support, not a medical device, not validated regulatory submission software, and not legal, patent or regulatory advice. It is not a substitute for a protocol, a statistician, an ethics committee or regulatory consultation, and nothing in it recommends a dose, a schedule or an off-label use. It supplies no clinical or epidemiological values of its own: every reference figure is transcribed from the source cited beside it and must be verified against the primary publication before use. The views expressed are the author's personal views and do not represent any current or former employer, client, institution, professional society or regulatory body. **Not for commercial use:** the tool is licensed under CC BY-NC 4.0. Provided as is, without warranty. The full terms are in the tool itself, under **Full terms of use** in the footer, and are accepted on first use.

## Try it

Open `index.html` in any browser, or publish the repository with GitHub Pages (Settings → Pages → Deploy from branch → `main` / `root`) and use the published URL.

There is nothing to install and nothing to build. No framework, no bundler, no dependencies, no network calls. Everything you enter stays in your own browser: the tool keeps a working copy in `localStorage` and exports to a file you control.

## Why it is built this way

A static page was chosen over a Python package or CLI for three reasons. The intended users are clinicians, translational scientists and development teams, for whom "open `index.html`" is the only install step that reliably works. The tool handles unpublished program data, so it should never need a server. And a single page with no dependencies will still open in ten years, which a build chain will not.

## What it will not do

The accuracy discipline of the book is enforced in the code, not just in the prose:

- **No invented numbers.** The tool supplies no incidence, response rate, adverse-effect rate or effect size of its own. Every figure in the reference data is transcribed from a cited source. Where a plan needs a value the literature does not give — a baseline incidence in your population, the adverse-effect rates you will quote from a label — the tool asks you for the value *and* for where it came from, and writes "not recorded" into the plan if you leave it blank.
- **Denominators travel with results.** Fields that take a result ask for its denominator, and the exported plan reproduces both.
- **Assumed effects are labelled as assumed.** The benefit–risk worksheet will not present a number-needed-to-treat without carrying the basis of the relative reduction alongside it.
- **Contexts of use are checked.** If you use a marker as predictive when the published evidence supports it only as prognostic, the tool says so, in the app and in the plan.
- **Gaps are stated, not filled.** The last section of every exported plan is the list of gaps the plan has not closed.

## The steps

| Step | Operationalizes |
|---|---|
| 1. The plan | — |
| 2. Translational readiness | Chapter 18.1 — the five ranking criteria |
| 3. Model scorecard | Chapter 9 — the model taxonomy and the resemblance table |
| 4. Compartment and confounding | Chapters 5, 10, 17 — compartment attribution, surveillance bias, effect measures |
| 5. Modality and reach | Chapter 12 — the modality-by-compartment grid and tumor penetration |
| 6. Combination specification | Chapter 13 — the five specification questions and the decision tree |
| 7. Biomarker context of use | Chapter 14 — contexts of use and what a predictive claim requires |
| 8. Stages and endpoints | Chapters 16.5 and 18.2 — the staged sequence, transitions, stopping triggers |
| 9. Prevention benefit–risk | Chapter 16.4 — the arithmetic and what moves it |
| 10. Falsification commitment | Chapter 18.5 — one result that would weaken the plan, and the action |
| 11. Reference candidates | Chapters 13 and 18 — the book's own worked candidates, read-only |
| 12. Development plan | The export |

`docs/METHOD.md` sets out each step's provenance in more detail, including what was deliberately left out.

## Files

```
index.html          the whole application
css/app.css         house style — the book's palette
js/data.js          reference data, transcribed from the book, with its sources
js/engine.js        state and the derived verdicts
js/export.js        the Markdown and JSON plan
js/app.js           rendering and interaction
docs/METHOD.md      provenance, step by step
```

## Contributing

Corrections to the reference data are welcome, and are the most valuable contribution. Open an issue or a pull request that names the source — author, journal, year, PMID or DOI — and, where the change is a number, its denominator. Changes that add a figure without a citable source will not be merged; that is the point of the tool.

## Licence

Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0) — see `LICENSE`. You may share and adapt the tool with attribution for education, research and your own non-commercial planning. **Commercial use is not permitted** without the author's written permission, including use inside a commercial product or service or in a fee-bearing consultancy deliverable.

The text of the book is not covered by this licence; all rights in it are reserved by the author. The published sources in the reference data remain the property of their own rights holders; they are cited, not reproduced.
