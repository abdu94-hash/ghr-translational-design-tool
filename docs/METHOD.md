# How this tool maps to the book

Every framework in the tool is a transcription, not an interpretation. This file records where each step comes from, what the tool adds, and what was deliberately left out.

Source numbers in square brackets are the book's own numbering; the full list is at the end of `js/data.js` and is reproduced in every exported plan for the sources that plan actually cites.

## Step 2 — Translational readiness (Chapter 18.1)

The five criteria and their rationales are the chapter's: evidence in humans, model relevance to the clinical scenario, ability to measure tumor engagement, availability of a comparator, treatment burden. The book applies them qualitatively and reaches a composite ranking of six settings.

**Added by the tool:** a 0–3 scale for each criterion, so that two candidates can be compared on the same sheet, and a required free-text field recording what each score rests on.

**Deliberately not added:** a threshold. The composite ranks candidates against each other; it does not certify one. The tool says so on the page, because a high total with a zero on engagement still yields a trial whose negative result could not be interpreted.

## Step 3 — Model scorecard (Chapter 9)

Nine model classes, each with what it addresses and what it does not (§9.1), scored against the five features of the clinical scenario (§9.4): established tumor, adult intervention, pharmacologic agent, intact immunity, human tumor or stroma.

The two classes the book marks as absent from its source set — a species-matched antagonist in a syngeneic host, and a humanized model — are present in the tool and labelled as absent, because naming the missing experiment is the chapter's conclusion.

**Added by the tool:** the union of features across the evidence a user lists, so that a plan leaning on three partial models can see which feature none of them supplies.

**Carried across as prose, not logic:** the reading of Ikeno and Zhang together (§9.2) and the value of a genuine negative (§9.3). The latter appears as a standing note; a negative experiment is entered in the same list as a positive one.

## Step 4 — Compartment and confounding (Chapters 5, 10, 17)

Five compartments — pituitary, hepatocyte, tumor cell, stroma and local ligand, host immune — and six checks drawn from the places the book shows the field going wrong: the missing compartment experiment, surveillance bias in observational cohorts, effect measures named rather than pooled, denominators travelling with proportions, prognostic markers mistaken for predictive, and reports that disagree on direction being stated rather than averaged.

Each check carries its consequence, and a user who answers "no" is asked how the plan will address it. The plan reproduces both.

**Added by the tool:** one derived warning. If the effect is attributed to the tumor cell and not to the hepatocyte, the tool points out that serum IGF-1 will confirm administration and absorption and will say nothing about tumor-level activity.

## Step 5 — Modality and reach (Chapter 12)

Five modality classes against the compartments they reach, with their development stage and established pharmacodynamic readout, from §12.3. The caution on tumor penetration is from §12.4: pegvisomant is a pegylated protein of roughly 42 kDa before conjugation, facing interstitial fluid pressure and, in PDAC, a dense collagenous matrix. Reaching the hepatocyte is established; reaching the tumor cell is assumed.

**Added by the tool:** a mismatch check between the compartment named in step 4 and the compartments the chosen modality reaches, and a prompt for the alternative the chapter says must be stated — that the effect may be substantially host-mediated.

## Step 6 — Combination specification (Chapter 13)

The five specification questions (§13.2) as free text with the chapter's rationale beside each, then the five-question decision tree (§13.3) as a structured answer set.

The tool's verdict logic follows the chapter's own reasoning: a "no" on Q1 to Q4 is a prerequisite rather than a weakness, and Q5 governs randomization rather than first-in-human design. The exact wording of each blocker is drawn from the chapter's treatment of the candidate that fails that question.

## Step 7 — Biomarker context of use (Chapter 14)

The ten candidate markers of the specimen-to-decision table, each with specimen, assay, reproducibility status, sampling time, cellular source, the context of use supported today, and the evidence that would be needed for predictive use.

The five context-of-use categories follow the BEST glossary [29]. The three elements of a predictive claim are §14.7, and all three are required.

**Added by the tool:** a check that compares the context of use a user claims for a marker against the contexts its published evidence supports, and reports the discrepancy in the plan. This is the step the chapter says most of the field's errors live in.

## Step 8 — Stages and endpoints (Chapters 16.5, 18.2)

The four stages with their contents and transition criteria, verbatim in substance from §18.2; the three pre-specified stopping triggers; the four conditions for a phase III proposal from §18.3; and the three prevention endpoints with their horizons and precedents from §16.5.

**Not supplied:** numerical boundaries. The book says they are to be set from the clinical backbone, expected event rates and assay variation before enrollment. The tool asks for them and, left blank, writes into the plan that they are not yet set.

## Step 9 — Prevention benefit–risk (Chapter 16.4)

The worksheet computes residual risk, absolute risk reduction, number needed to treat and events averted per 100 and per 1,000 from a baseline risk and a relative reduction the user enters. The book's worked example — a 25 percent relative reduction turning 4 percent into 3 percent, one event averted per 100, and 1 percent into 0.75 percent, one event averted per 400 — is shown as an illustration, labelled as illustrative, and is not pre-filled.

The four labeled adverse effects of pegvisomant are listed with no incidence attached, because the label does not give incidences for an oncology or prevention population. The tool asks for the rate the user will quote and its source.

The five variables that move the calculation — baseline incidence, duration, alternative prevention, harms and burden, patient preferences — are reproduced as standing notes.

## Step 10 — Falsification commitment (Chapter 18.5)

Free-text commitments with an owner and a review point, and the chapter's four worked examples in a reference panel.

## Step 11 — Reference candidates (Chapters 13, 18)

Seven read-only cards: the five combination candidates of §13.1 and §13.4, plus relapsed Ewing sarcoma and colorectal neoplasia in acromegaly from the §18.1 composite ranking. Each carries its verdict, strengths, weaknesses, available tumor pharmacodynamic endpoint, the decision tree as the book answers it, and its sources in full.

Nothing on these cards is copied into a user's plan. They are there to calibrate entries, and they date: the ranking is the book's as of its sources, and the patent and trial positions in particular move.

## What was left out

- **The exhibit specification blocks.** Those are a feature of the book's apparatus, not of a development plan.
- **The illustration and mind-map content.** Visual aids for a reader, not inputs to a design.
- **Chapter 15, the patent landscape.** Freedom to operate appears in the plan as one of the four phase III conditions and as a Stage 0 task, which is where a planning tool can honestly leave it; a patent position cannot be assessed from a static table and needs counsel.
- **Any ranking of the user's own candidates against each other.** The tool scores one plan at a time. Comparing candidates is the user's judgement, informed by the composite score and the reference cards.

## Keeping it current

The reference data lives in one file, `js/data.js`, with each entry carrying its sources. When a source is superseded — a trial reports, a patent issues, a cohort is replicated — edit that entry and nothing else. The tool itself holds no numbers.
