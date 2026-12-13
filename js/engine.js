/* GHR Translational Design Tool — state and derivations.
 *
 * Every verdict here is a restatement of what the user entered, measured
 * against a published gate. The engine never supplies evidence of its own.
 */

const STORAGE_KEY = "ghr-design-tool-v1";

function blankState() {
  return {
    version: 1,
    meta: { program: "", agent: "", tumor: "", setting: "treatment", author: "", date: todayISO(), notes: "" },
    readiness: {}, readinessWhy: {},
    models: [],
    compartments: [], compartmentNote: "", checks: {}, checkNotes: {},
    modality: "", exposureMeasure: "", hostMediated: "",
    spec: {}, tree: {},
    markers: [], predictive: {}, predictiveNote: "",
    stage: "", stageNote: "", endpointPrimary: "", endpointSupporting: "",
    stoppingNumbers: "", phase3: {},
    prevention: { question: "", endpoint: "", surveillance: "", careHeld: "" },
    br: { baseline: "", baselineSrc: "", rrr: "", rrrBasis: "assumed", duration: "", horizonN: "100", rates: {}, ratesSrc: "" },
    falsify: []
  };
}

function todayISO() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return Object.assign(blankState(), JSON.parse(raw));
  } catch (e) { /* fall through to a blank plan */ }
  return blankState();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* private mode: in-memory only */ }
}

function setPath(path, value) {
  const parts = path.split(".");
  let o = state;
  for (let i = 0; i < parts.length - 1; i++) {
    if (o[parts[i]] === undefined || o[parts[i]] === null) o[parts[i]] = {};
    o = o[parts[i]];
  }
  o[parts[parts.length - 1]] = value;
  saveState();
}

function getPath(path) {
  return path.split(".").reduce((o, k) => (o === undefined || o === null ? undefined : o[k]), state);
}

/* ---------------- derivations ---------------- */

/* Readiness: the five criteria of chapter 18, scored 0–3 each. */
function readinessVerdict() {
  const scored = READINESS_CRITERIA.filter(c => state.readiness[c.id] !== undefined && state.readiness[c.id] !== "");
  if (scored.length === 0) return null;
  const total = scored.reduce((s, c) => s + Number(state.readiness[c.id]), 0);
  const max = scored.length * 3;
  const zeros = scored.filter(c => Number(state.readiness[c.id]) === 0);
  const ones = scored.filter(c => Number(state.readiness[c.id]) === 1);
  const gaps = [];
  zeros.forEach(c => gaps.push({ id: c.id, text: c.label + " scores 0. This is a gate, not a weakness: the plan has to create this evidence before it can use it." }));
  ones.forEach(c => gaps.push({ id: c.id, text: c.label + " scores 1. Name in the plan the specific work that raises it, and where that work sits in the stage sequence." }));
  const unscored = READINESS_CRITERIA.length - scored.length;
  return { total: total, max: max, complete: unscored === 0, unscored: unscored, gaps: gaps, zeros: zeros.length };
}

/* Model scorecard: how closely the cited evidence resembles the clinical scenario. */
function modelVerdict() {
  if (!state.models.length) return null;
  const union = { established: false, adult: false, pharmacologic: false, immunity: false, humanTissue: false };
  let best = null, bestScore = -1;
  state.models.forEach(m => {
    const cls = MODEL_CLASSES.find(c => c.id === m.classId);
    if (!cls) return;
    let score = 0;
    MODEL_ATTRS.forEach(a => {
      const v = cls.attrs[a.id];
      if (v === true) { union[a.id] = true; score += 2; }
      else if (v === "partly" || v === null) { if (union[a.id] !== true) union[a.id] = "partly"; score += 1; }
    });
    if (score > bestScore) { bestScore = score; best = cls; }
  });
  const missing = MODEL_ATTRS.filter(a => union[a.id] !== true);
  return { union: union, best: best, missing: missing };
}

/* The combination decision tree of chapter 13.3. */
function treeVerdict() {
  const t = state.tree;
  const answered = TREE_QUESTIONS.filter(q => t[q.id]).length;
  if (answered === 0) return null;
  const blockers = [];
  if (t.q1 === "no") blockers.push({ q: "Q1", text: "No comparison isolates an incremental effect over the backbone alone. Until one does, any human result is uninterpretable as a combination claim." });
  if (t.q2 === "no") blockers.push({ q: "Q2", text: "The blockade in the supporting evidence is genetic or lifelong, not an administered drug in an adult with an established tumor. The prerequisite is that experiment, not a trial." });
  if (t.q3 === "no") blockers.push({ q: "Q3", text: "Human exposure is not feasible with an obtainable agent. Supply, not biology, is the binding constraint — and in this field it has eliminated more combinations than biology has." });
  if (t.q4 === "no") blockers.push({ q: "Q4", text: "No tumor-level pharmacodynamic endpoint is available, so a negative result would not be interpretable. Develop or validate a readout before dosing." });
  const softs = [];
  if (t.q1 === "partly") softs.push({ q: "Q1", text: "The incremental effect is isolated within the model only. State in the plan what a human comparator would add." });
  if (t.q2 === "partly") softs.push({ q: "Q2", text: "Human exposure exists but is uninterpretable. Say what it does and does not establish, with denominators." });
  if (t.q3 === "partly") softs.push({ q: "Q3", text: "The agent is obtainable but has no administered-drug precedent for this hypothesis. A dosing rationale beyond the approved label is needed." });
  if (t.q4 === "partly") softs.push({ q: "Q4", text: "The readout is feasible but non-specific or biopsy-limited. Pre-specify how an uninformative assay will be acted on." });

  let level, headline;
  if (blockers.length) {
    level = "stop";
    headline = "Prerequisite work before any human study in this setting.";
  } else if (answered < TREE_QUESTIONS.length) {
    level = "open";
    headline = "Tree incomplete — " + answered + " of " + TREE_QUESTIONS.length + " questions answered.";
  } else if (t.q5 === "yes" && t.q1 === "yes" && t.q2 === "yes" && t.q3 === "yes" && t.q4 === "yes") {
    level = "go";
    headline = "A first-stage human design is justifiable, and the conditions for randomization are stated.";
  } else {
    level = "go";
    headline = "A first-stage human design is justifiable. Randomization waits on the Q5 conditions.";
  }
  return { level: level, headline: headline, blockers: blockers, softs: softs, answered: answered };
}

/* A predictive claim needs all three elements (ch 14.7). */
function predictiveVerdict() {
  const missing = PREDICTIVE_ELEMENTS.filter(e => !state.predictive[e.id]);
  const any = PREDICTIVE_ELEMENTS.some(e => state.predictive[e.id]);
  if (!any && missing.length === PREDICTIVE_ELEMENTS.length) return null;
  return { ok: missing.length === 0, missing: missing };
}

/* Markers used outside the context of use their evidence supports. */
function markerWarnings() {
  const out = [];
  state.markers.forEach(m => {
    const ref = MARKERS.find(x => x.id === m.id);
    if (!ref || !m.cou) return;
    if (!ref.supported.includes(m.cou)) {
      out.push({
        marker: ref.label,
        claimed: (COU_CATEGORIES.find(c => c.id === m.cou) || {}).label,
        supported: ref.supportedText,
        needed: ref.needed
      });
    }
  });
  return out;
}

/* Benefit–risk arithmetic (ch 16.4). Inputs are the user's; nothing is assumed. */
function benefitRisk() {
  const b = parseFloat(state.br.baseline);
  const r = parseFloat(state.br.rrr);
  if (!isFinite(b) || !isFinite(r) || b <= 0 || r <= 0) return null;
  const baseline = b / 100, rrr = r / 100;
  const residual = baseline * (1 - rrr);
  const arr = baseline - residual;
  if (arr <= 0) return null;
  const nnt = 1 / arr;
  const n = parseFloat(state.br.horizonN) || 100;
  return {
    baselinePct: b, rrrPct: r, residualPct: round(residual * 100, 4),
    arrPct: round(arr * 100, 4), nnt: Math.round(nnt),
    perN: round(arr * n, 3), n: n,
    per100: round(arr * 100, 3), per1000: round(arr * 1000, 2),
    basis: state.br.rrrBasis
  };
}

function round(x, d) {
  const f = Math.pow(10, d);
  return Math.round(x * f) / f;
}

/* Which steps have something in them — drives the ticks in the step list. */
function stepFilled(id) {
  switch (id) {
    case "setup": return !!(state.meta.program || state.meta.tumor);
    case "readiness": return Object.keys(state.readiness).length > 0;
    case "models": return state.models.length > 0;
    case "causal": return state.compartments.length > 0 || Object.keys(state.checks).length > 0;
    case "modality": return !!state.modality;
    case "combination": return Object.keys(state.tree).length > 0 || Object.values(state.spec).some(v => v);
    case "biomarker": return state.markers.length > 0;
    case "design": return !!state.stage || !!state.endpointPrimary;
    case "prevention": return !!state.prevention.question || !!benefitRisk();
    case "falsify": return state.falsify.length > 0;
    case "plan": return false;
    case "library": return false;
    default: return false;
  }
}
