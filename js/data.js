/* GHR Translational Design Tool — reference data.
 *
 * Everything in this file is transcribed from the frameworks in
 * "Growth Hormone Receptor Signaling in Cancer: Evidence and Prospects for
 * Therapy and Prevention" (Selim Medical Press). Source numbers in square
 * brackets are that book's source numbers; the full list is in SOURCES below.
 *
 * Rule observed throughout: no rate, incidence or effect size is supplied by
 * the tool unless it appears in a published source cited here. Where a plan
 * needs a number the literature does not give (adverse-event rates from a
 * label, baseline incidence in a chosen population), the tool asks the user
 * to enter it and records where it came from.
 */

const SOURCES = {
  1: "Guevara-Aguirre J, et al. Sci Transl Med 2011;3(70):70ra13. PMID 21325617.",
  2: "Steuerman R, Shevah O, Laron Z. Eur J Endocrinol 2011;164(4):485–489. PMID 21292919.",
  3: "Tsatsaris E, et al. J Clin Endocrinol Metab 2026;111(9):e2135–e2145. PMID 41913644.",
  4: "Rosendal C, et al. Eur J Endocrinol 2026;195(1):138–151. PMID 42405492.",
  5: "Tritos NA, et al. Endocr Connect 2025;14(9):e250247 (ACROSTUDY). PMID 40923548.",
  6: "ClinicalTrials.gov NCT00976508 (figitumumab + pegvisomant, phase 1).",
  7: "EU Clinical Trials Register EudraCT 2009-012769-74 (A4021040 results).",
  8: "Stergiopoulos GM, et al. Front Oncol 2025;15:1667628. PMID 41347090.",
  9: "DuBois SG, et al. J Clin Oncol 2023;41(11):2098–2107. PMID 36669140.",
  10: "Kaseb AO, et al. Front Oncol 2022;12:986305. PMID 36276070.",
  11: "Lin CC, et al. Clin Mol Hepatol 2021;27(2):313–328. PMID 33317258.",
  12: "Chesnokova V, et al. PNAS 2016;113(23):E3250–E3259, with correction. PMID 27226307.",
  13: "ClinicalTrials.gov NCT01261000 (colon tissue p53 under GHR blockade; 8 patients, p53 at 8 weeks).",
  14: "SOMAVERT (pegvisomant) US prescribing information, DailyMed.",
  15: "Ikeno Y, et al. J Gerontol A Biol Sci Med Sci 2009;64(5):522–529. PMID 19228785.",
  16: "Zhang X, et al. Carcinogenesis 2007;28(1):143–150. PMID 16916863.",
  17: "Divisova J, et al. Breast Cancer Res Treat 2006;98(3):315–327. PMID 16541323.",
  18: "Wang Y, et al. J Mol Endocrinol 2025;75(1):e250007. PMID 40298337.",
  19: "Basu R, et al. Int J Mol Sci 2024;25(13):7438. PMID 39000545.",
  20: "Ahmad A, et al. Transl Oncol 2026;68:102787. PMID 42061046.",
  21: "Basu R, et al. Horm Cancer 2017;8(3):143–156. PMID 28293855.",
  22: "Kang CW, et al. iScience 2024;27(7):110137. PMID 39006481.",
  23: "Waters MJ, Brooks AJ, Chhabra Y. JAKSTAT 2014;3(2):e29569. PMID 25101218.",
  24: "ClinicalTrials.gov NCT04522180 (cimdelirsen phase 2; 34 patients, percent change in IGF-1 at week 27).",
  25: "Boguszewski MCS, et al. Eur J Endocrinol 2022;186(6):P35–P52. PMID 35319491.",
  26: "Larsson SC, et al. Cancer Med 2020;9(18):6836–6842. PMID 32717139.",
  27: "US 11,857,602 B2 — GH antagonist and anti-cancer composition combination therapy.",
  28: "WO 2025/088605 A2/A3 — human GHR antagonists and methods of use (OPKO Biologics).",
  29: "FDA–NIH Biomarker Working Group, BEST Resource (NBK326791).",
  30: "FDA. Clinical trial endpoints for the approval of cancer drugs and biologics, 2018.",
  31: "Basu R, Boguszewski CL, Kopchick JJ. Endocr Rev 2025;46(2):224–280. PMID 39657053.",
  32: "Guevara A, Kopchick J. Growth Horm IGF Res 2026;84:101700. PMID 42061055."
};

/* ------------------------------------------------------------------ *
 * Step 1 — Translational readiness: the five ranking criteria (ch 18) *
 * ------------------------------------------------------------------ */

const READINESS_CRITERIA = [
  {
    id: "human",
    label: "Evidence in humans",
    why: "Nothing substitutes for a human observation.",
    levels: [
      { v: 0, label: "None" },
      { v: 1, label: "Expression or prognostic association only" },
      { v: 2, label: "Replicated risk association, or human tissue pharmacodynamics" },
      { v: 3, label: "A clinical observation under the intervention itself" }
    ],
    bookBest: "Ewing sarcoma (one durable remission) [8]; colorectal neoplasia in acromegaly (replicated risk plus tissue pharmacodynamics) [3, 4, 12, 13]."
  },
  {
    id: "model",
    label: "Model relevance to the clinical scenario",
    why: "Administered drug, adult animal, established tumor, relevant backbone.",
    levels: [
      { v: 0, label: "No in vivo model" },
      { v: 1, label: "Genetic or lifelong blockade only" },
      { v: 2, label: "Administered drug, but host or backbone mismatched" },
      { v: 3, label: "Administered drug, adult host, established tumor, current backbone" }
    ],
    bookBest: "PDAC with gemcitabine [19]; NSCLC with radiation [18]."
  },
  {
    id: "engagement",
    label: "Ability to measure tumor engagement",
    why: "Determines whether a negative result is interpretable.",
    levels: [
      { v: 0, label: "No readout proposed" },
      { v: 1, label: "Systemic readout only (serum IGF-1)" },
      { v: 2, label: "Tumor-level readout proposed but not validated" },
      { v: 3, label: "Validated tumor-level readout, or non-invasive imaging endpoint" }
    ],
    bookBest: "NSCLC with radiation (imaging perfusion and hypoxia); colorectal (biopsy, demonstrated readout) [12, 13, 18]."
  },
  {
    id: "comparator",
    label: "Availability of a comparator",
    why: "Determines whether benefit can be estimated.",
    levels: [
      { v: 0, label: "No comparator conceivable" },
      { v: 1, label: "Historical or external control only" },
      { v: 2, label: "A standard backbone exists but the population is unsettled" },
      { v: 3, label: "Standard backbone, randomizable" }
    ],
    bookBest: "PDAC and NSCLC (standard backbones); not HCC until selection is resolved [10, 11]."
  },
  {
    id: "burden",
    label: "Treatment burden",
    why: "Determines acceptability, decisively in prevention.",
    levels: [
      { v: 0, label: "Daily injection over years in a well population" },
      { v: 1, label: "Added chronic dosing in a chronic disease population" },
      { v: 2, label: "Added dosing alongside active cancer treatment" },
      { v: 3, label: "Short exposure in advanced disease" }
    ],
    bookBest: "Lowest in advanced disease; highest in prevention [14]."
  }
];

/* ------------------------------------------------------------- *
 * Step 2 — Model scorecard: does the evidence resemble the clinic *
 * (ch 9.1 taxonomy and ch 9.4 resemblance table)                  *
 * ------------------------------------------------------------- */

const MODEL_CLASSES = [
  {
    id: "wholebody",
    label: "Whole-body receptor loss (Ghr/BP knockout)",
    addresses: "Does lifelong absence of receptor signaling change lifetime tumor development and tumor mortality?",
    notAddresses: "The effect of a drug on an existing tumor.",
    attrs: { established: false, adult: false, pharmacologic: false, immunity: true, humanTissue: false },
    src: [15]
  },
  {
    id: "conditional",
    label: "Tissue-specific receptor loss (conditional deletion)",
    addresses: "Which compartment mediates a phenotype — liver, mammary epithelium, muscle, immune lineages.",
    notAddresses: "Underrepresented relative to its value; the single most informative class for the compartment question.",
    attrs: { established: false, adult: false, pharmacologic: false, immunity: true, humanTissue: false },
    src: []
  },
  {
    id: "ghexcess",
    label: "GH excess (GH transgenic; acromegaly model)",
    addresses: "Does endocrine ligand excess change tumor behavior?",
    notAddresses: "Adult blockade of any kind.",
    attrs: { established: null, adult: false, pharmacologic: false, immunity: true, humanTissue: false },
    src: [19, 22]
  },
  {
    id: "gha",
    label: "Antagonist-transgenic host (GHA transgenic)",
    addresses: "Does chronic antagonism change tumor biology in an immunocompetent host?",
    notAddresses: "Adult pharmacologic blockade.",
    attrs: { established: true, adult: false, pharmacologic: false, immunity: true, humanTissue: false },
    src: [20]
  },
  {
    id: "carcinogenesis",
    label: "Spontaneous / carcinogen-induced cross",
    addresses: "Carcinogenesis and early progression in an intact host — the right class for prevention.",
    notAddresses: "The treatment question.",
    attrs: { established: false, adult: false, pharmacologic: false, immunity: true, humanTissue: false },
    src: [12, 16]
  },
  {
    id: "xenograft",
    label: "Xenograft in immunodeficient host, administered antagonist",
    addresses: "Does the drug change growth of a human tumor in vivo?",
    notAddresses: "Anything requiring immunity, or a human-like stroma.",
    attrs: { established: true, adult: true, pharmacologic: true, immunity: false, humanTissue: "partly" },
    src: [10, 17, 18, 19]
  },
  {
    id: "syngeneic",
    label: "Immunocompetent syngeneic (murine tumor, murine host)",
    addresses: "Immune-dependent effects.",
    notAddresses: "Murine tumor biology and murine GH–GHR pharmacology differ from human.",
    attrs: { established: true, adult: null, pharmacologic: null, immunity: true, humanTissue: false },
    src: [20]
  },
  {
    id: "matched",
    label: "Species-matched antagonist in a syngeneic host",
    addresses: "Adult pharmacologic blockade with intact immunity — the missing experiment.",
    notAddresses: "Human tumor or human stroma.",
    attrs: { established: true, adult: true, pharmacologic: true, immunity: true, humanTissue: false },
    src: [],
    note: "Not in this source set — this is the experiment the book identifies as missing."
  },
  {
    id: "humanized",
    label: "Humanized model",
    addresses: "Human tumor and partly human immunity under an administered drug.",
    notAddresses: "Fully reconstituted immunity.",
    attrs: { established: true, adult: true, pharmacologic: true, immunity: "partly", humanTissue: true },
    src: [],
    note: "Not in this source set."
  }
];

const MODEL_ATTRS = [
  { id: "established", label: "Established tumor" },
  { id: "adult", label: "Adult intervention" },
  { id: "pharmacologic", label: "Pharmacologic agent" },
  { id: "immunity", label: "Intact immunity" },
  { id: "humanTissue", label: "Human tumor / stroma" }
];

/* ------------------------------------------------------------ *
 * Step 3 — Compartment and confounding (ch 5, 10, 17)            *
 * ------------------------------------------------------------ */

const COMPARTMENTS = [
  { id: "pituitary", label: "Pituitary — endocrine ligand", note: "Reached by secretion-directed therapy only." },
  { id: "hepatic", label: "Hepatocyte — circulating IGF-1", note: "Reached by antisense and by receptor antagonism; this is what serum IGF-1 reports." },
  { id: "tumor", label: "Tumor cell", note: "The compartment the treatment hypothesis usually assumes; penetration is unmeasured for a pegylated protein." },
  { id: "stroma", label: "Stroma and local ligand", note: "Local GH in mucosa and in adenocarcinoma-associated fibroblasts [12]; mechanistically relevant, not noise." },
  { id: "immune", label: "Host immune compartment", note: "Checkpoint and chemokine effects seen only in immunocompetent hosts [20]." }
];

const CAUSAL_CHECKS = [
  {
    id: "compartment_experiment",
    label: "Has a compartment experiment been done — tumor-restricted GHR knockdown or deletion in both a xenograft and a syngeneic model?",
    consequence: "Without it, a plan cannot tell whether the antagonist's effect is tumor- or host-mediated, and therefore cannot tell which measurements will be informative."
  },
  {
    id: "surveillance",
    label: "If the evidence is observational, is differential surveillance handled explicitly (comparable intervals, colonoscopy quality recorded, person-time captured)?",
    consequence: "Specialist care in acromegaly includes intensified surveillance, including colonoscopy. An unadjusted incidence comparison measures looking as well as disease [3, 4]."
  },
  {
    id: "effect_measure",
    label: "Is each effect measure named for what it is (HR, IRR, OR, SIR) rather than reported as a generic 'risk'?",
    consequence: "The book's cohorts report colorectal estimates of 1.84 and 1.78 on different measures; combining them as one number misstates both [3, 4]."
  },
  {
    id: "denominator",
    label: "Does every proportion in the plan travel with its denominator?",
    consequence: "Objective responses in NCT00976508 were 0 of 17 and 3 of 6 evaluable participants by dose group — '50 percent' is not a response rate [6, 7]."
  },
  {
    id: "prognostic",
    label: "Is any proposed selection marker shown to be more than prognostic?",
    consequence: "A worse-prognosis marker looks like a non-response marker in a single-arm study, and looks predictive against an active control [29]."
  },
  {
    id: "direction",
    label: "Where reports disagree on the direction of the association, is the disagreement stated rather than averaged?",
    consequence: "GHR expression is a negative prognostic factor in PDAC and down-regulated expression is unfavorable in HCV-related HCC; antibody and cut-point differences may explain it, and may not [11, 19, 31]."
  }
];

/* --------------------------------------------- *
 * Step 4 — Modality by compartment grid (ch 12)  *
 * --------------------------------------------- */

const MODALITIES = [
  {
    id: "secretion",
    label: "Secretion-directed therapy",
    agents: "SSTR ligands, dopamine agonists, GHRH antagonists",
    reaches: ["pituitary"],
    stage: "Approved in acromegaly",
    pd: "Serum GH and IGF-1",
    src: [14]
  },
  {
    id: "antisense",
    label: "Hepatic antisense",
    agents: "Cimdelirsen (IONIS-GHR-LRx)",
    reaches: ["hepatic"],
    stage: "Phase 2 completed in acromegaly — 34 patients, primary outcome percent change in IGF-1 at week 27",
    pd: "Serum IGF-1",
    src: [24]
  },
  {
    id: "antagonist",
    label: "Competitive receptor antagonist",
    agents: "Pegvisomant [14]; GHA2-PEG [18]; unnamed antagonists in the PDAC study [19]",
    reaches: ["hepatic", "tumor", "stroma"],
    stage: "Approved in acromegaly; phase 1 in oncology combination; case-level in HCC",
    pd: "Serum IGF-1 (labeled); colonic p53/APC (demonstrated in humans) [12, 13]",
    src: [14, 18, 19],
    caution: "Reaching the hepatocyte is established; reaching the tumor cell is assumed. A pegylated protein of roughly 42 kDa before conjugation faces interstitial pressure and, in PDAC, a dense collagenous matrix."
  },
  {
    id: "antibody",
    label: "Anti-GHR antibody",
    agents: "Monoclonal antibodies; may act by receptor downregulation or Fc effects",
    reaches: ["tumor", "stroma"],
    stage: "Preclinical / investigational",
    pd: "Not established",
    src: [31]
  },
  {
    id: "genetic",
    label: "Genetic blockade (GHA transgene, knockout)",
    agents: "Model systems only",
    reaches: ["pituitary", "hepatic", "tumor", "stroma", "immune"],
    stage: "Model only — not a drug",
    pd: "Tumor growth; checkpoint and chemokine proteins",
    src: [20],
    caution: "Whole-organism lifelong blockade. Evidence from this class cannot stand in for adult pharmacologic blockade."
  }
];

/* --------------------------------------------------- *
 * Step 5 — Combination decision tree (ch 13.3)         *
 * --------------------------------------------------- */

const TREE_QUESTIONS = [
  {
    id: "q1",
    label: "Q1. Do the models isolate an incremental effect of GHR blockade over the backbone alone?",
    options: [
      { v: "yes", label: "Yes — concurrent backbone-alone arms" },
      { v: "partly", label: "Partly — within the model only" },
      { v: "no", label: "No — no comparator" }
    ]
  },
  {
    id: "q2",
    label: "Q2. Was the blockade pharmacologic, administered to an adult animal with an established tumor?",
    options: [
      { v: "yes", label: "Yes" },
      { v: "partly", label: "Partly — human exposure, but uninterpretable" },
      { v: "no", label: "No — lifelong transgene or genetic model" }
    ]
  },
  {
    id: "q3",
    label: "Q3. Is human exposure feasible with an obtainable agent, at a dose with a pharmacodynamic anchor?",
    options: [
      { v: "yes", label: "Yes — an obtainable agent with a dosing rationale" },
      { v: "partly", label: "Partly — obtainable, but no administered-drug precedent for this hypothesis" },
      { v: "no", label: "No — supply is the binding constraint" }
    ]
  },
  {
    id: "q4",
    label: "Q4. Is there a measurable tumor-level pharmacodynamic endpoint in this setting?",
    options: [
      { v: "yes", label: "Yes — validated or non-invasive" },
      { v: "partly", label: "Partly — feasible but non-specific or biopsy-limited" },
      { v: "no", label: "No" }
    ]
  },
  {
    id: "q5",
    label: "Q5. Are the conditions for randomization stated — combination tolerability without compromising backbone delivery, engagement evidence, a pre-specified clinical endpoint and realistic event assumptions?",
    options: [
      { v: "yes", label: "Yes — all four stated" },
      { v: "partly", label: "Partly" },
      { v: "no", label: "No" }
    ],
    src: [29, 30]
  }
];

const SPEC_QUESTIONS = [
  { id: "contribution", label: "What is the partner's contribution?", hint: "A combination is interpretable only if the backbone has known activity in the population. The strongest preclinical evidence in this field was generated against gemcitabine monotherapy, which is no longer the usual comparator [19]." },
  { id: "comparator", label: "What is the comparator?", hint: "For an early-phase study it may be none, with toxicity, exposure and pharmacodynamics as the endpoints. For any claim of benefit it must be the backbone alone, randomized. ACROSTUDY is the cautionary case [5]." },
  { id: "timing", label: "What is the timing?", hint: "If the role is to attenuate efflux and EMT programs, the antagonist should precede or accompany the cytotoxic agent; a lead-in window also allows single-agent pharmacodynamic measurement [19, 21]." },
  { id: "supply", label: "Is drug supply feasible?", hint: "This question has eliminated more combinations in this field than biology has. Pegvisomant is marketed and obtainable, but an oncology study needs sponsor-supported supply and a dosing rationale beyond the acromegaly label [14]." },
  { id: "toxicity", label: "What toxicities overlap?", hint: "Hepatic precautions overlap with most cytotoxics and with hepatic metastatic disease; improved insulin sensitivity interacts with corticosteroids and cachexia; injection burden adds to a chemotherapy schedule [14]." }
];

/* ------------------------------------------------------------------- *
 * Reference library — the book's own worked candidates (read-only)     *
 * ------------------------------------------------------------------- */

const LIBRARY = [
  {
    id: "pdac",
    rank: 1,
    label: "GHR antagonist + gemcitabine, pancreatic ductal adenocarcinoma",
    verdict: "Lead treatment candidate, with the backbone updated",
    strengths: "Multiple antagonists tested, so the effect is not agent-idiosyncratic; mechanism consistent across cultured cells, xenografts and the human PDAC transcriptome; human prognostic expression data; administered drug in adult animals.",
    weaknesses: "Immunodeficient hosts; no monotherapy benefit claim; the preclinical backbone is gemcitabine monotherapy, no longer standard.",
    tree: { q1: "yes", q2: "yes", q3: "yes", q4: "partly", q5: "partly" },
    pd: "Biopsy feasible in a minority; transporter and EMT readouts available but non-specific; a GH-specific transcriptional readout would need development.",
    src: [19, 31]
  },
  {
    id: "nsclc",
    rank: 2,
    label: "GHR antagonist + radiation, non-small cell lung cancer",
    verdict: "Second; strong feasibility",
    strengths: "Administered drug, measured systemic pharmacodynamics, a growth-delay endpoint, three mechanistic readouts, and a standard modality in a disease where radiotherapy is routine. GHA2-PEG 30 mg/kg/day with 10 × 2.5 Gy over five days increased median time to fourfold pre-radiation volume from 23 to 28 days (P < 0.05), with IGF-1 reduced 56 to 59 percent.",
    weaknesses: "Effect magnitude modest; immunodeficient host; non-standard fractionation; single cell line.",
    tree: { q1: "yes", q2: "yes", q3: "yes", q4: "yes", q5: "partly" },
    pd: "Imaging-based perfusion and hypoxia endpoints.",
    src: [18]
  },
  {
    id: "chemoimmuno",
    rank: 3,
    label: "GHR blockade + cisplatin + anti-PD-1, lung cancer",
    verdict: "Third; needs the administered-drug preclinical study first",
    strengths: "Immunocompetent host; a contemporary, clinically standard backbone; an immune mechanism with a chemokine axis measurable in human tissue.",
    weaknesses: "The blockade is a lifelong transgene, not an administered drug in an adult — the single most important limitation in the chapter.",
    tree: { q1: "partly", q2: "no", q3: "partly", q4: "yes", q5: "no" },
    pd: "Immune density; CXCL10.",
    src: [20]
  },
  {
    id: "dual",
    rank: 4,
    label: "GHR antagonist + IGF-1R antibody (dual blockade)",
    verdict: "Fourth; supply and tissue prerequisites",
    strengths: "The only human combination experience and the only remarkable human outcome: 24 patients in NCT00976508, objective responses in 0 of 17 and 3 of 6 evaluable participants by dose group, and one patient in complete remission more than ten years after discontinuation, having progressed on IGF-1R monotherapy.",
    weaknesses: "Figitumumab development discontinued, so supply is the binding constraint; the IGF-1R class carries hyperglycemia and, on a chemotherapy-plus-thoracic-radiation backbone, excess toxicity.",
    tree: { q1: "no", q2: "partly", q3: "no", q4: "no", q5: "no" },
    pd: "None established.",
    src: [6, 7, 8, 9]
  },
  {
    id: "hcc",
    rank: 5,
    label: "GHR antagonist + current systemic therapy, hepatocellular carcinoma",
    verdict: "Fifth; cohort first, not a trial",
    strengths: "Human signal on both the ligand and the receptor side.",
    weaknesses: "The selection rule is unresolved — tissue and blood evidence point in different directions; hepatic toxicity in a population with liver disease.",
    tree: { q1: "yes", q2: "yes", q3: "yes", q4: "no", q5: "no" },
    pd: "Tissue and blood discordant.",
    src: [10, 11]
  },
  {
    id: "ewing",
    rank: 6,
    label: "Relapsed Ewing sarcoma",
    verdict: "Prerequisite first: recover and characterize the archived tumor; resolve drug supply",
    strengths: "The strongest single human observation in the field — a long-term complete response.",
    weaknesses: "The largest operational obstacles; the randomized phase III at the IGF-1R node is the cautionary history.",
    tree: { q1: "no", q2: "partly", q3: "no", q4: "no", q5: "no" },
    pd: "Not established.",
    src: [6, 8, 9]
  },
  {
    id: "colorectal",
    rank: 7,
    label: "Colorectal neoplasia in acromegaly (prevention, observational)",
    verdict: "Best human evidence and the only demonstrated human tissue pharmacodynamic endpoint; longest horizon, highest burden if a drug is added",
    strengths: "Replicated risk association in two national cohorts (colorectal estimates 1.84 and 1.78, on different measures), locally expressed GH in mucosa under conditions predisposing to cancer, and colonic p53 and APC induction under GHR blockade — p53 the registered primary outcome of an 8-patient study at 8 weeks.",
    weaknesses: "Surveillance bias is the central design problem; adenoma-to-carcinoma progression takes years, so exposure must be sustained; colonoscopic surveillance with polypectomy already works and must be preserved in every arm.",
    tree: { q1: "partly", q2: "yes", q3: "yes", q4: "yes", q5: "partly" },
    pd: "Colonic p53 / APC, demonstrated in humans.",
    src: [3, 4, 12, 13]
  }
];

/* --------------------------------------------------------- *
 * Step 6 — Biomarker contexts of use (ch 14)                 *
 * --------------------------------------------------------- */

const COU_CATEGORIES = [
  { id: "susceptibility", label: "Susceptibility / risk", note: "Identifies who is more likely to develop the disease." },
  { id: "prognostic", label: "Prognostic", note: "Identifies likelihood of an outcome regardless of treatment. Most of the field's errors live in the step from here to predictive." },
  { id: "predictive", label: "Predictive", note: "Identifies who is more likely to benefit from this treatment. Requires a randomized interaction test." },
  { id: "pd", label: "Pharmacodynamic / response (engagement)", note: "Shows the drug did what it was given to do. Not a selection marker." },
  { id: "diagnostic", label: "Diagnostic", note: "Detects or confirms disease." }
];

const MARKERS = [
  {
    id: "ghr_ihc", label: "Tumor GHR protein", specimen: "FFPE tumor", assay: "IHC",
    repro: "Not standardized; antibody- and compartment-dependent",
    timing: "Archival or on-study baseline", source: "Tumor; stroma contributes",
    supported: ["prognostic"], supportedText: "Prognostic in PDAC; stratification only",
    needed: "A validated assay plus a randomized interaction test", src: [19, 29, 31]
  },
  {
    id: "ghr_ratio", label: "Tumor / adjacent GHR mRNA ratio", specimen: "Paired tumor and adjacent tissue", assay: "qRT-PCR",
    repro: "Reported with a defined cut-point (≤0.1) in one cohort",
    timing: "Resection", source: "Tumor vs adjacent liver",
    supported: ["prognostic"], supportedText: "Prognostic in HCV-related HCC",
    needed: "Independent replication, then an interaction test", src: [11]
  },
  {
    id: "local_gh", label: "Local tumor / stromal GH", specimen: "Tumor tissue", assay: "IHC, ISH, transcript",
    repro: "Not standardized", timing: "Baseline", source: "Epithelium and fibroblasts",
    supported: [], supportedText: "Mechanistic support only — theoretically the correct marker, not yet usable",
    needed: "A quantitative, non-antibody-dependent method, then an interaction test", src: [12, 31]
  },
  {
    id: "serum_gh", label: "Serum GH", specimen: "Serum", assay: "Immunoassay",
    repro: "Standardized assays exist; pulsatility and pegvisomant cross-reactivity limit use",
    timing: "Standardized time; avoid during antagonist therapy", source: "Pituitary",
    supported: ["prognostic"], supportedText: "Prognostic in HCC",
    needed: "An interaction test, and resolution of the tissue/blood discordance", src: [10, 11, 14]
  },
  {
    id: "serum_igf1", label: "Serum IGF-1", specimen: "Serum", assay: "Immunoassay, age/sex reference or × ULN",
    repro: "Well established; multi-assay comparability requires × ULN",
    timing: "Pre-dose, standardized", source: "Liver",
    supported: ["pd"], supportedText: "Pharmacodynamic (systemic); the labeled treatment goal in acromegaly",
    needed: "Not a candidate for tumor prediction — it reports hepatic blockade, not tumor-level activity", src: [5, 14, 29]
  },
  {
    id: "socs2", label: "SOCS2 transcript, paired biopsy", specimen: "Fresh or RNA-preserved tumor", assay: "qRT-PCR or RNA-seq",
    repro: "Not yet deployed clinically in this field",
    timing: "Pre-dose and on-treatment, fixed interval", source: "Tumor and stroma",
    supported: ["pd"], supportedText: "Proposed pharmacodynamic; development required. Directly STAT5-driven and GH-responsive — the leading candidate for a tumor engagement assay",
    needed: "Analytical validation: reproducibility, sampling windows, tissue adequacy", src: [23, 29, 31]
  },
  {
    id: "colon_p53", label: "Colonic p53 / APC", specimen: "Paired colonic biopsy", assay: "IHC",
    repro: "Demonstrated in a human acromegaly study; registered endpoint (8 patients, p53 at 8 weeks)",
    timing: "Baseline and on-treatment", source: "Colonic epithelium",
    supported: ["pd"], supportedText: "Pharmacodynamic, prevention-relevant and organ-specific",
    needed: "n/a for engagement use; does not transfer to a treatment setting", src: [12, 13]
  },
  {
    id: "pstat5", label: "Tumor pSTAT5", specimen: "FFPE tumor", assay: "IHC",
    repro: "Fixation- and compartment-sensitive", timing: "Time-matched to dosing", source: "Tumor; immune cells",
    supported: ["pd"], supportedText: "Supportive pharmacodynamic only — many alternative drivers",
    needed: "Corroboration with a GH-specific readout", src: [23, 29]
  },
  {
    id: "abc_emt", label: "ABC transporter / EMT panels", specimen: "Tumor tissue", assay: "Transcript or IHC",
    repro: "Multi-input, not specific", timing: "On-treatment", source: "Tumor and stroma",
    supported: [], supportedText: "Mechanistic corroboration only — not a basis for a go/no-go decision",
    needed: "Not suitable as a decision marker", src: [19, 20, 21]
  },
  {
    id: "d3ghr", label: "GHR exon 3 deletion / haplotypes", specimen: "Blood", assay: "Genotyping",
    repro: "Assay reliability has been problematic for d3-GHR", timing: "Any", source: "Germline",
    supported: [], supportedText: "Assess on three criteria before any use: assay reliability, independent replication, and whether the mechanism is plausible for the endpoint",
    needed: "Reliable allele discrimination, replication, then an interaction test", src: [29, 31]
  }
];

const PREDICTIVE_ELEMENTS = [
  { id: "assay", label: "An analytically validated assay with a pre-specified cut-point", note: "Not a cut-point chosen after seeing outcomes." },
  { id: "interaction", label: "A randomized comparison with a pre-specified interaction test", note: "Marker measured in all patients, not only in those selected by it [29]." },
  { id: "notprognostic", label: "Evidence that the marker is not merely prognostic", note: "Shown by the interaction, not by a difference in outcome between marker groups." }
];

/* -------------------------------------------------------- *
 * Step 7 — Stages, endpoints and horizons (ch 16.5, 18.2)   *
 * -------------------------------------------------------- */

const STAGES = [
  {
    id: "0", label: "Stage 0 — assay and feasibility work, no patients dosed",
    contains: [
      "Develop and analytically validate a GH-specific tumor-level pharmacodynamic assay; SOCS2 transcript in paired biopsies is the leading candidate. Establish reproducibility, sampling windows and tissue adequacy [23, 29].",
      "Perform the pharmacokinetic bridging analysis relating published mouse antagonist exposures to achievable human exposure. If the required exposure is unachievable, the program needs a new molecule, not a trial [14, 18, 19].",
      "Complete the compartment experiment: tumor-restricted GHR knockdown or deletion in a xenograft and in a syngeneic model.",
      "Complete the administered-drug immunocompetent experiment, solving the species-matching problem.",
      "Recover and characterize any archived exceptional-responder tumor [8].",
      "Map the intellectual property position for each candidate agent with counsel [27, 28]."
    ],
    transition: "An analytically validated tumor engagement assay, a feasible human exposure with a pharmacodynamic anchor, and a compartment determination that identifies which measurements will be informative."
  },
  {
    id: "1", label: "Stage 1 — safety, exposure and pharmacodynamic feasibility in patients",
    contains: [
      "Combination with a standard backbone in the lead setting.",
      "Single-agent lead-in window to permit attribution.",
      "Paired tumor sampling where safe; systemic IGF-1 throughout [14, 29]."
    ],
    transition: "Acceptable tolerability without compromising backbone delivery; demonstrated target engagement at the tumor, or a demonstrated host-mediated mechanism with its own validated systemic readout; and feasible drug supply for a larger study."
  },
  {
    id: "2", label: "Stage 2 — randomized expansion",
    contains: [
      "Backbone with or without the antagonist, with a pre-specified clinical primary endpoint such as progression-free survival, and response duration, overall survival and quality of life as supporting outcomes [29, 30].",
      "Marker measured in all patients with a pre-specified interaction test, so that this study generates the predictive-biomarker evidence the field lacks [29]."
    ],
    transition: "Reproducible activity and acceptable tolerability."
  },
  {
    id: "3", label: "Stage 3 — confirmation",
    contains: ["Reserved for reproducible activity and acceptable tolerability."],
    transition: "—"
  }
];

const STOPPING_TRIGGERS = [
  "Unacceptable toxicity, by pre-defined rate and grade.",
  "Frequent interruption of the active backbone, by pre-defined proportion of planned dose delivered.",
  "Adequate circulating exposure with consistently uninformative tumor assays — the trigger that sends the team back to drug delivery, assay performance or target choice rather than to dose escalation."
];

const PHASE3_CONDITIONS = [
  { id: "activity", label: "Reproducible activity in at least one randomized comparison, with an effect size and event rate that make a confirmatory trial feasible." },
  { id: "tolerability", label: "Tolerability acceptable over the intended duration in the intended population, with the metabolic and hepatic interactions managed prospectively [14]." },
  { id: "population", label: "A defined population — by tumor type, backbone or marker — with the selection rule specified in advance and evidence that it is not merely prognostic [29]." },
  { id: "supply", label: "Secured drug supply and a resolved intellectual property position for the intended commercial path [27, 28]." }
];

const PREVENTION_ENDPOINTS = [
  {
    id: "pathway", outcome: "Pathway change in mucosa (p53, APC, a GH-specific transcript)",
    demonstrates: "Biological activity of the drug in the target tissue",
    horizon: "Weeks to months",
    precedent: "Demonstrated in human acromegaly biopsies [12, 13]",
    cannot: "Prevention"
  },
  {
    id: "adenoma", outcome: "Advanced adenoma incidence",
    demonstrates: "Effect on a precursor with a documented definition",
    horizon: "3–5 years", precedent: "None", cannot: "Cancer prevention"
  },
  {
    id: "cancer", outcome: "Invasive cancer incidence",
    demonstrates: "Clinical prevention benefit",
    horizon: "5–10+ years", precedent: "None", cannot: "Mechanism"
  }
];

const PREVENTION_QUESTIONS = [
  { id: "first", label: "Prevention of a first cancer" },
  { id: "second", label: "Prevention of a second primary" },
  { id: "recurrence", label: "Prevention of recurrence after cancer treatment", note: "Strictly a treatment question, not a prevention question." }
];

/* -------------------------------------------------------- *
 * Step 8 — Benefit–risk worksheet (ch 16.4)                 *
 * -------------------------------------------------------- */

const BENEFIT_RISK_NOTES = [
  { id: "baseline", label: "Baseline incidence", note: "Set by age, site and existing screening. Selecting older patients, patients with prior adenomas or a second-primary history improves the ratio substantially." },
  { id: "duration", label: "Duration", note: "Adenoma-to-carcinoma progression takes years, so exposure must be sustained. Multiplying a daily injection across five to ten years changes both cost and acceptability." },
  { id: "alternative", label: "Alternative prevention", note: "Colonoscopic surveillance with polypectomy already works. A drug must add benefit on top of it, not be compared against nothing — so every arm must preserve established care." },
  { id: "harms", label: "Harms and burden", note: "Injection-site lipohypertrophy, systemic hypersensitivity, transaminase elevation and hypoglycemia on glucose-lowering therapy are labeled effects [14]. The label does not give incidences for an oncology or prevention population, so enter the rate you will quote and say where it came from." },
  { id: "preferences", label: "Patient preferences", note: "A person already managing a chronic endocrine disease with injections holds an informed view about adding another for a one-in-a-hundred benefit. Treat that contribution as evidence, not courtesy." }
];

/* Labeled adverse effects of pegvisomant, with no incidence attached.
 * The tool never supplies a rate. */
const LABELED_EFFECTS = [
  "Injection-site lipohypertrophy",
  "Systemic hypersensitivity",
  "Transaminase elevation",
  "Hypoglycemia on glucose-lowering therapy"
];
