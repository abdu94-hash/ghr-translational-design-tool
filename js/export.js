/* GHR Translational Design Tool — export.
 * Builds the development plan as Markdown from the recorded state.
 * Anything not entered is written as not recorded, never filled in.
 */

function slug(s) {
  return (s || "ghr-development-plan").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "ghr-development-plan";
}

function planFilename(ext) {
  return slug(state.meta.program) + "-" + (state.meta.date || todayISO()) + "." + ext;
}

function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function copyText(text, btn) {
  const done = () => { if (btn) { const t = btn.textContent; btn.textContent = "Copied"; setTimeout(() => { btn.textContent = t; }, 1600); } };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}

function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", "");
  ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
  document.body.removeChild(ta);
}

function v(x, fallback) {
  const s = (x === undefined || x === null) ? "" : String(x).trim();
  return s ? s : (fallback || "_Not recorded._");
}

/* The short form of the terms, reproduced in every exported plan so that the
 * document carries them wherever it is sent. The full 15 clauses are on the page. */
const TERMS_SHORT = [
  "Educational use only; this tool accompanies a specialist book and applies the frameworks in it.",
  "Not medical advice, not clinical decision support, and not for use in the care of any individual patient.",
  "Not a medical device and not validated regulatory submission software; nothing here may be filed or submitted without independent verification.",
  "Not legal or patent advice; freedom to operate must be assessed with qualified counsel.",
  "Not a substitute for a protocol, a statistician, an ethics committee or consultation with a regulatory authority.",
  "The tool supplies no clinical or epidemiological values; every reference figure is transcribed from its cited source and must be verified against the primary publication.",
  "Trial status, product labels, guidance and patents change; verify every item against the current source before use.",
  "Computations are arithmetic on the entered inputs and carry no claim that those inputs are correct or transportable.",
  "An absolute risk reduction or number needed to treat computed from an assumed relative effect is an illustration, not evidence of benefit.",
  "The verdicts restate published frameworks; they are not peer review, not an endorsement, and not a determination that any study should proceed.",
  "Nothing here recommends a dose, a schedule, a route or an off-label use of any medicine.",
  "The views are the author's personal views only and do not represent any employer, client, institution, professional society or regulatory body.",
  "Not for commercial use: licensed under CC BY-NC 4.0. Share and adapt with attribution for non-commercial purposes only.",
  "All rights in the book are reserved by the author, and the cited sources remain the property of their own rights holders.",
  "Provided as is, without warranty of any kind and with no liability for any decision taken in reliance on it."
];

function buildMarkdown() {
  const L = [];
  const m = state.meta;
  const usedSources = new Set();
  const cite = ids => { (ids || []).forEach(i => usedSources.add(i)); return ids && ids.length ? " [" + ids.join(", ") + "]" : ""; };

  L.push("# Development plan: " + v(m.program, "untitled plan"));
  L.push("");
  L.push("| | |");
  L.push("|---|---|");
  L.push("| Agent | " + v(m.agent) + " |");
  L.push("| Tumor type and setting | " + v(m.tumor) + " |");
  L.push("| What is being planned | " + ({ treatment: "Treatment of established cancer", prevention: "Prevention of a first cancer or second primary", survivorship: "Survivorship / replacement safety" }[m.setting] || "_Not recorded._") + " |");
  L.push("| Prepared by | " + v(m.author) + " |");
  L.push("| Date | " + v(m.date) + " |");
  L.push("");
  L.push("> **Educational planning document. Not medical advice, not clinical decision support, not a medical device, not legal or regulatory advice. Not for commercial use.**");
  L.push("> ");
  L.push("> This plan was assembled with the GHR Translational Design Tool, which applies the frameworks in *Growth Hormone Receptor Signaling in Cancer: Evidence and Prospects for Therapy and Prevention* to the evidence entered by its user. Every number below was entered by that user or transcribed from a cited source; the tool supplies no incidence, response rate, adverse-effect rate or effect size of its own, and has not verified the entries against their primary publications. It is not a substitute for a protocol, a statistician, an ethics committee, regulatory consultation or patent counsel. Nothing here recommends a dose, a schedule or an off-label use. The views are the author\u2019s personal views only.");
  L.push("");
  if (m.notes) { L.push(m.notes); L.push(""); }

  /* 1. Readiness */
  L.push("## 1. Translational readiness");
  L.push("");
  L.push("| Criterion | Score (0–3) | Evidence entered |");
  L.push("|---|---|---|");
  READINESS_CRITERIA.forEach(c => {
    const s = state.readiness[c.id];
    const lvl = s === undefined || s === "" ? "—" : s + " — " + (c.levels.find(l => String(l.v) === String(s)) || {}).label;
    L.push("| " + c.label + " | " + lvl + " | " + v(state.readinessWhy[c.id], "—") + " |");
  });
  L.push("");
  const rv = readinessVerdict();
  if (rv) {
    L.push("**Composite " + rv.total + " of " + rv.max + ".**" + (rv.complete ? "" : " " + rv.unscored + " criteria not scored."));
    if (rv.gaps.length) { L.push(""); rv.gaps.forEach(g => L.push("- " + g.text)); }
    L.push("");
  }

  /* 2. Models */
  L.push("## 2. Evidence base and model scorecard");
  L.push("");
  if (!state.models.length) L.push("_No in vivo evidence recorded._");
  else {
    state.models.forEach((x, i) => {
      const cls = MODEL_CLASSES.find(c => c.id === x.classId);
      L.push("**" + (i + 1) + ". " + (cls ? cls.label : "_Model class not chosen_") + "**");
      L.push("");
      L.push("- Citation: " + v(x.citation));
      L.push("- Result, with denominator: " + v(x.result));
      if (cls) {
        L.push("- Addresses: " + cls.addresses);
        L.push("- Does not address: " + cls.notAddresses + (cls.src.length ? cite(cls.src) : ""));
      }
      L.push("");
    });
    const mv = modelVerdict();
    if (mv) {
      L.push("| Feature of the clinical scenario | Covered |");
      L.push("|---|---|");
      MODEL_ATTRS.forEach(a => {
        const val = mv.union[a.id];
        L.push("| " + a.label + " | " + (val === true ? "Yes" : val === "partly" ? "Partly" : "No") + " |");
      });
      L.push("");
      if (mv.missing.length) {
        L.push("**Not covered by the evidence listed:** " + mv.missing.map(a => a.label.toLowerCase()).join(", ") + ".");
        L.push("");
      }
    }
  }

  /* 3. Compartment */
  L.push("## 3. Compartment attribution and confounding");
  L.push("");
  L.push("- Compartment the effect is attributed to: " + (state.compartments.length ? state.compartments.map(c => (COMPARTMENTS.find(x => x.id === c) || {}).label).join("; ") : "_Not recorded._"));
  L.push("- What the attribution rests on: " + v(state.compartmentNote));
  L.push("");
  L.push("| Check | Answer | If not satisfied |");
  L.push("|---|---|---|");
  CAUSAL_CHECKS.forEach(c => {
    const a = state.checks[c.id];
    L.push("| " + c.label + " | " + ({ yes: "Yes", no: "No", na: "Not applicable" }[a] || "—") + " | " + (a === "no" ? v(state.checkNotes[c.id], "No remedy recorded. " + c.consequence) : "—") + " |");
  });
  L.push("");

  /* 4. Modality */
  L.push("## 4. Modality and reach");
  L.push("");
  const mod = MODALITIES.find(x => x.id === state.modality);
  if (mod) {
    L.push("- Modality: " + mod.label + " (" + mod.agents + ")" + cite(mod.src));
    L.push("- Compartments reached: " + mod.reaches.map(r => (COMPARTMENTS.find(c => c.id === r) || {}).label).join("; "));
    L.push("- Development stage: " + mod.stage);
    L.push("- Established pharmacodynamic readout: " + mod.pd);
    if (mod.caution) L.push("- Caution: " + mod.caution);
  } else L.push("_No modality recorded._");
  L.push("- How tumor exposure will be measured: " + v(state.exposureMeasure));
  if (state.hostMediated) L.push("- Systemic readout if the mechanism is host-mediated: " + state.hostMediated);
  L.push("");

  /* 5. Combination */
  L.push("## 5. Combination specification");
  L.push("");
  SPEC_QUESTIONS.forEach(q => {
    L.push("**" + q.label + "**");
    L.push("");
    L.push(v(state.spec[q.id]));
    L.push("");
  });
  const tv = treeVerdict();
  if (tv) {
    L.push("### Decision tree");
    L.push("");
    L.push("| Question | Answer |");
    L.push("|---|---|");
    TREE_QUESTIONS.forEach(q => {
      const a = state.tree[q.id];
      const lab = a ? (q.options.find(o => o.v === a) || {}).label : "—";
      L.push("| " + q.label + " | " + lab + " |");
    });
    L.push("");
    L.push("**" + tv.headline + "**");
    if (tv.blockers.length || tv.softs.length) {
      L.push("");
      tv.blockers.forEach(b => L.push("- " + b.q + ": " + b.text));
      tv.softs.forEach(s => L.push("- " + s.q + ": " + s.text));
    }
    L.push("");
  }

  /* 6. Biomarkers */
  L.push("## 6. Biomarkers and contexts of use");
  L.push("");
  if (!state.markers.length) L.push("_No markers recorded._");
  else {
    L.push("| Marker | Context of use claimed | Decision it drives | Supported today | Needed for predictive use |");
    L.push("|---|---|---|---|---|");
    state.markers.forEach(x => {
      const ref = MARKERS.find(r => r.id === x.id);
      if (!ref) return;
      cite(ref.src);
      L.push("| " + ref.label + " | " + ((COU_CATEGORIES.find(c => c.id === x.cou) || {}).label || "—") + " | " + v(x.use, "—") + " | " + ref.supportedText + " | " + ref.needed + " |");
    });
    L.push("");
    const warn = markerWarnings();
    if (warn.length) {
      L.push(warn.length === 1 ? "**Marker used beyond its supported context of use:**" : "**Markers used beyond their supported contexts of use:**");
      L.push("");
      warn.forEach(x => L.push("- " + x.marker + " claimed as " + x.claimed + ". Supported today: " + x.supported + ". Needed: " + x.needed + "."));
      L.push("");
    }
    if (state.markers.some(x => x.cou === "predictive")) {
      const pv = predictiveVerdict();
      L.push("**A predictive claim requires all three elements" + cite([29]) + ":**");
      L.push("");
      PREDICTIVE_ELEMENTS.forEach(e => L.push("- [" + (state.predictive[e.id] ? "x" : " ") + "] " + e.label));
      if (state.predictiveNote) { L.push(""); L.push("Interaction test specified: " + state.predictiveNote); }
      if (pv && !pv.ok) { L.push(""); L.push("**A predictive claim is not yet supportable.** Missing: " + pv.missing.map(x => x.label.toLowerCase()).join("; ") + "."); }
      L.push("");
    }
  }

  /* 7. Stage and endpoints */
  L.push("## 7. Stage, endpoints and stopping rules");
  L.push("");
  const st = STAGES.find(s => s.id === state.stage);
  if (st) {
    L.push("**" + st.label + "**");
    L.push("");
    st.contains.forEach(c => L.push("- " + c));
    L.push("");
    L.push("Criterion for the next transition: " + st.transition);
    L.push("");
    L.push("How this plan meets it: " + v(state.stageNote));
    L.push("");
  } else L.push("_No stage recorded._\n");
  if (state.stage && state.stage !== "0") {
    L.push("- Primary endpoint: " + v(state.endpointPrimary));
    L.push("- Supporting outcomes: " + v(state.endpointSupporting));
    L.push("");
    L.push("Stopping triggers, pre-specified before enrollment" + cite([29, 30]) + ":");
    L.push("");
    STOPPING_TRIGGERS.forEach(t => L.push("- " + t));
    L.push("");
    L.push("Numerical boundaries: " + v(state.stoppingNumbers, "_Not yet set. The tool does not supply boundaries; set them from the clinical backbone, expected event rates and assay variation before enrollment._"));
    L.push("");
  }
  const met = PHASE3_CONDITIONS.filter(c => state.phase3[c.id]);
  if (met.length) {
    L.push("**Conditions for a phase III proposal — " + met.length + " of 4 met:**");
    L.push("");
    PHASE3_CONDITIONS.forEach(c => L.push("- [" + (state.phase3[c.id] ? "x" : " ") + "] " + c.label));
    if (met.length < 4) { L.push(""); L.push("A proposal lacking any one of these is premature" + cite([9]) + "."); }
    L.push("");
  }

  /* 8. Prevention */
  const bv = benefitRisk();
  if (state.prevention.question || bv) {
    L.push("## 8. Prevention: question, endpoint and benefit–risk");
    L.push("");
    const pq = PREVENTION_QUESTIONS.find(q => q.id === state.prevention.question);
    L.push("- Question: " + (pq ? pq.label + (pq.note ? " — " + pq.note : "") : "_Not recorded._"));
    const pe = PREVENTION_ENDPOINTS.find(e => e.id === state.prevention.endpoint);
    if (pe) {
      cite([12, 13]);
      L.push("- Endpoint: " + pe.outcome + " — horizon " + pe.horizon + ". Demonstrates " + pe.demonstrates.toLowerCase() + "; cannot establish " + pe.cannot.toLowerCase() + ". Precedent in this field: " + pe.precedent + ".");
    }
    L.push("- Surveillance control: " + v(state.prevention.surveillance));
    L.push("- Established care preserved in every arm: " + v(state.prevention.careHeld));
    L.push("");
    if (bv) {
      L.push("| Input or output | Value | Basis |");
      L.push("|---|---|---|");
      L.push("| Baseline risk over the exposure period | " + bv.baselinePct + "% | " + v(state.br.baselineSrc, "_source not recorded_") + " |");
      L.push("| Relative reduction | " + bv.rrrPct + "% | " + (bv.basis === "assumed" ? "**Assumed, not observed**" : v(state.br.rrrSource, "stated as observed; study not recorded")) + " |");
      L.push("| Duration of exposure | " + v(state.br.duration, "—") + " | entered |");
      L.push("| Residual risk | " + bv.residualPct + "% | computed |");
      L.push("| Absolute risk reduction | " + bv.arrPct + "% | computed |");
      L.push("| People treated per event averted | " + bv.nnt + " | computed |");
      L.push("| Events averted per 100 treated | " + bv.per100 + " | computed |");
      L.push("| Events averted per 1,000 treated | " + bv.per1000 + " | computed |");
      L.push("");
      if (bv.basis === "assumed") {
        L.push("> The relative effect above is assumed, not observed in this population. Every figure derived from it inherits that assumption and must be presented with it.");
        L.push("");
      }
      L.push("Harms over the same horizon — labeled effects of pegvisomant, with the rate as entered" + cite([14]) + ":");
      L.push("");
      LABELED_EFFECTS.forEach((e, i) => L.push("- " + e + ": " + v(state.br.rates["r" + i], "_rate not entered_")));
      if (state.br.ratesSrc) { L.push(""); L.push("Source for those rates: " + state.br.ratesSrc); }
      L.push("");
    }
  }

  /* 9. Falsification */
  L.push("## 9. Falsification commitments");
  L.push("");
  if (!state.falsify.length) L.push("_None recorded. A plan with no result that would weaken it cannot be wrong, which in this field has been expensive._");
  else state.falsify.forEach((f, i) => {
    L.push((i + 1) + ". **Result that would weaken the plan:** " + v(f.result));
    L.push("   **Action:** " + v(f.action));
    L.push("   **Decided by:** " + v(f.owner));
  });
  L.push("");

  /* 10. Open gaps, gathered */
  const gaps = collectGaps();
  L.push("## 10. Gaps this plan has not closed");
  L.push("");
  if (!gaps.length) L.push("_No gaps flagged by the tool. That is a statement about completeness of entry, not about the evidence._");
  else gaps.forEach(g => L.push("- " + g));
  L.push("");

  /* Sources */
  const ids = Array.from(usedSources).sort((a, b) => a - b);
  if (ids.length) {
    L.push("## Sources cited above");
    L.push("");
    ids.forEach(i => L.push(i + ". " + SOURCES[i]));
    L.push("");
  }
  L.push("---");
  L.push("");
  L.push("## Terms this document is produced under");
  L.push("");
  TERMS_SHORT.forEach(t => L.push("- " + t));
  L.push("");
  L.push("Generated by the GHR Translational Design Tool. Frameworks from *Growth Hormone Receptor Signaling in Cancer: Evidence and Prospects for Therapy and Prevention* (Selim Medical Press). Source numbers are the book's. The full 15 clauses are in the tool, under Full terms of use.");
  return L.join("\n");
}

function collectGaps() {
  const g = [];
  const rv = readinessVerdict();
  if (rv) rv.gaps.forEach(x => g.push(x.text));
  const mv = modelVerdict();
  if (mv) mv.missing.forEach(a => g.push(a.label + " is not established by any model class in the evidence base."));
  CAUSAL_CHECKS.filter(c => state.checks[c.id] === "no" && !state.checkNotes[c.id]).forEach(c => g.push("Unresolved check: " + c.label));
  if (state.modality && !state.exposureMeasure) g.push("No measure of tumor exposure is recorded for the chosen modality.");
  const tv = treeVerdict();
  if (tv) tv.blockers.forEach(b => g.push("Decision tree " + b.q + ": " + b.text));
  markerWarnings().forEach(x => g.push("Marker beyond its supported context of use: " + x.marker + " claimed as " + x.claimed + "."));
  const pv = predictiveVerdict();
  if (pv && !pv.ok) pv.missing.forEach(x => g.push("Predictive claim missing: " + x.label));
  if (state.stage && state.stage !== "0" && !state.stoppingNumbers) g.push("Numerical stopping boundaries are not set.");
  const bv = benefitRisk();
  if (bv && bv.basis === "assumed") g.push("The relative reduction in the benefit–risk worksheet is assumed, not observed.");
  if (bv && !state.br.baselineSrc) g.push("The baseline risk in the benefit–risk worksheet has no recorded source.");
  if (bv) LABELED_EFFECTS.forEach((e, i) => { if (!state.br.rates["r" + i]) g.push("No rate entered for " + e.toLowerCase() + "."); });
  if (!state.falsify.length) g.push("No falsification commitment is recorded.");
  return g;
}
