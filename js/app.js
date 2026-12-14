/* GHR Translational Design Tool — rendering and interaction. */

const STEPS = [
  { id: "setup",       label: "The plan",                      ref: "" },
  { id: "readiness",   label: "Translational readiness",        ref: "Chapter 18.1" },
  { id: "models",      label: "Model scorecard",                ref: "Chapter 9" },
  { id: "causal",      label: "Compartment and confounding",    ref: "Chapters 5, 10, 17" },
  { id: "modality",    label: "Modality and reach",             ref: "Chapter 12" },
  { id: "combination", label: "Combination specification",      ref: "Chapter 13" },
  { id: "biomarker",   label: "Biomarker context of use",       ref: "Chapter 14" },
  { id: "design",      label: "Stages and endpoints",           ref: "Chapters 16.5, 18.2" },
  { id: "prevention",  label: "Prevention benefit–risk",   ref: "Chapter 16.4" },
  { id: "falsify",     label: "Falsification commitment",       ref: "Chapter 18.5" },
  { id: "library",     label: "Reference candidates",           ref: "Chapters 13, 18" },
  { id: "plan",        label: "Development plan",               ref: "" }
];

let current = "setup";

/* ---------------- small DOM helpers ---------------- */

function h(tag, attrs, children) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    if (k === "class") e.className = attrs[k];
    else if (k === "html") e.innerHTML = attrs[k];
    else if (k === "text") e.textContent = attrs[k];
    else if (k.startsWith("on") && typeof attrs[k] === "function") e.addEventListener(k.slice(2), attrs[k]);
    else if (attrs[k] === true) e.setAttribute(k, "");
    else if (attrs[k] !== false && attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
  }
  (children || []).forEach(c => { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return e;
}

function srcText(ids) {
  if (!ids || !ids.length) return "";
  return "Sources [" + ids.join(", ") + "]";
}

function field(labelText, path, opts) {
  opts = opts || {};
  const id = "f_" + path.replace(/\./g, "_");
  const tag = opts.multiline ? "textarea" : "input";
  const input = h(tag, {
    id: id, type: opts.type || "text",
    placeholder: opts.placeholder || "",
    min: opts.min, step: opts.step,
    oninput: e => { setPath(path, e.target.value); if (opts.live) opts.live(); if (opts.rerender) render(); }
  });
  if (opts.multiline) input.value = getPath(path) || "";
  else input.value = getPath(path) || "";
  return h("div", { class: "field" }, [
    h("label", { class: "fl", for: id, text: labelText }),
    input,
    opts.hint ? h("p", { class: "hint", text: opts.hint }) : null
  ]);
}

function selectField(labelText, path, options, opts) {
  opts = opts || {};
  const id = "s_" + path.replace(/\./g, "_");
  const sel = h("select", { id: id, onchange: e => { setPath(path, e.target.value); render(); } },
    [h("option", { value: "", text: opts.blank || "— choose —" })].concat(
      options.map(o => h("option", { value: o.v, text: o.label }))
    ));
  sel.value = getPath(path) || "";
  return h("div", { class: "field" }, [
    h("label", { class: "fl", for: id, text: labelText }), sel,
    opts.hint ? h("p", { class: "hint", text: opts.hint }) : null
  ]);
}

function radioGroup(path, options, opts) {
  opts = opts || {};
  const name = "r_" + path.replace(/\./g, "_");
  const cur = String(getPath(path) === undefined ? "" : getPath(path));
  return h("div", { class: opts.inline ? "inline-radios" : "radios" }, options.map(o => {
    const input = h("input", {
      type: "radio", name: name, value: String(o.v),
      onchange: () => { setPath(path, String(o.v)); render(); }
    });
    if (cur === String(o.v)) input.checked = true;
    return h("label", {}, [input, h("span", { text: o.label })]);
  }));
}

function checkbox(labelText, path, hint) {
  const input = h("input", { type: "checkbox", onchange: e => { setPath(path, e.target.checked); render(); } });
  if (getPath(path)) input.checked = true;
  return h("label", { class: "check" }, [
    input,
    h("span", {}, [h("span", { text: labelText }), hint ? h("div", { class: "hint", text: hint }) : null])
  ]);
}

function verdictBox(cls, title, lines) {
  return h("div", { class: "verdict " + (cls || "") }, [
    h("h4", { text: title }),
    lines && lines.length ? h("ul", {}, lines.map(l => h("li", { text: l }))) : null
  ]);
}

function stepHead(step) {
  return h("div", { class: "stephead" }, [
    h("h2", { text: step.label }),
    step.ref ? h("p", { class: "ref", text: "Operationalizes " + step.ref + " of the book." }) : null
  ]);
}

/* ---------------- steps ---------------- */

const views = {};

views.setup = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[0]));
  w.appendChild(h("p", { class: "lede", text: "Name the program and the question. Everything that follows is recorded against these, and the exported plan carries them at the top so a reader knows what was being planned, by whom, and when." }));
  w.appendChild(h("fieldset", {}, [
    h("legend", { text: "Identification" }),
    h("div", { class: "grid2" }, [
      field("Program or plan name", "meta.program", { placeholder: "e.g. GHR antagonist + gemcitabine-based backbone, PDAC" }),
      field("Agent", "meta.agent", { placeholder: "e.g. pegvisomant", hint: "Name the molecule you intend to dose, not the class." }),
      field("Tumor type and setting", "meta.tumor", { placeholder: "e.g. metastatic pancreatic ductal adenocarcinoma, first line" }),
      field("Prepared by", "meta.author"),
      field("Date", "meta.date", { type: "text" })
    ]),
    h("div", { class: "field" }, [
      h("label", { class: "fl", text: "What is being planned" }),
      radioGroup("meta.setting", [
        { v: "treatment", label: "Treatment of established cancer" },
        { v: "prevention", label: "Prevention of a first cancer or second primary" },
        { v: "survivorship", label: "Survivorship / replacement safety" }
      ], { inline: true }),
      h("p", { class: "hint", text: "Prevention of recurrence after cancer treatment is a treatment question, not a prevention question, and belongs in the first category." })
    ]),
    field("Notes", "meta.notes", { multiline: true, placeholder: "Anything a reader of the plan needs before the evidence." })
  ]));
  if (state.meta.setting === "survivorship") {
    w.appendChild(h("div", { class: "note caution", html: "<strong>Survivorship.</strong> The book's position is that the antagonist hypothesis must not influence growth hormone replacement practice absent evidence, and that children and survivors require population-specific evidence. Keep alignment with the international consensus on replacement safety " + srcLink([25]) + "." }));
  }
  return w;
};

function srcLink(ids) {
  return "<span class=\"tag\">" + srcText(ids) + "</span>";
}

views.readiness = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[1]));
  w.appendChild(h("p", { class: "lede", text: "Five criteria rank development opportunities. Score each from the evidence you actually hold, and write down what the score rests on — a score with no evidence beside it is an opinion." }));
  const fs = h("fieldset", {}, [h("legend", { text: "The five criteria" })]);
  READINESS_CRITERIA.forEach(c => {
    fs.appendChild(h("div", { class: "crit" }, [
      h("h4", { text: c.label }),
      h("p", { class: "why", text: c.why }),
      radioGroup("readiness." + c.id, c.levels.map(l => ({ v: l.v, label: l.v + " — " + l.label }))),
      field("Evidence for this score", "readinessWhy." + c.id, { multiline: false, placeholder: "Study, cohort or assay, with its denominator" }),
      h("p", { class: "srcnote", text: "Best-scoring setting in the book: " + c.bookBest })
    ]));
  });
  w.appendChild(fs);

  const v = readinessVerdict();
  if (v) {
    const lines = v.gaps.map(g => g.text);
    if (!v.complete) lines.push(v.unscored + " criteri" + (v.unscored === 1 ? "on" : "a") + " not yet scored.");
    w.appendChild(verdictBox(v.zeros ? "stop" : (v.total >= v.max * 0.7 ? "go" : ""),
      "Composite score " + v.total + " of " + v.max + (v.zeros ? " — " + v.zeros + " criterion at zero" : ""), lines));
    w.appendChild(h("p", { class: "srcnote", text: "The score ranks candidates against each other. It is not a threshold: a high total with a zero on engagement still yields a trial whose negative result could not be interpreted." }));
  }
  return w;
};

views.models = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[2]));
  w.appendChild(h("p", { class: "lede", text: "List the in vivo evidence the plan leans on, by model class. The scorecard then shows which features of the clinical scenario your evidence covers, and which it does not — the point of the chapter is that different classes answer different questions and cannot substitute for one another." }));

  const fs = h("fieldset", {}, [h("legend", { text: "Evidence cited" })]);
  const list = h("div", { class: "rowlist" });
  state.models.forEach((m, i) => {
    const cls = MODEL_CLASSES.find(c => c.id === m.classId);
    list.appendChild(h("div", { class: "rowcard" }, [
      h("div", { class: "rowtop" }, [
        h("h4", { text: "Evidence " + (i + 1) }),
        h("button", { class: "del", text: "Remove", onclick: () => { state.models.splice(i, 1); saveState(); render(); } })
      ]),
      selectField("Model class", "models." + i + ".classId", MODEL_CLASSES.map(c => ({ v: c.id, label: c.label }))),
      cls ? h("p", { class: "srcnote", text: "Addresses: " + cls.addresses + " — Does not address: " + cls.notAddresses + (cls.src.length ? " " + srcText(cls.src) + "." : "") + (cls.note ? " " + cls.note : "") }) : null,
      field("Citation or internal study", "models." + i + ".citation", { placeholder: "First author, journal, year, or an internal study number" }),
      field("What it showed, with its denominator", "models." + i + ".result", { multiline: true, placeholder: "Effect, comparator arm, n per group, and whether nulls were reported" })
    ]));
  });
  fs.appendChild(list);
  fs.appendChild(h("button", {
    class: "btn btn-quiet", text: "Add evidence",
    onclick: () => { state.models.push({ classId: "", citation: "", result: "" }); saveState(); render(); }
  }));
  w.appendChild(fs);

  const v = modelVerdict();
  if (v) {
    const tbl = h("table", {}, [
      h("thead", {}, [h("tr", {}, [h("th", { text: "Feature of the clinical scenario" }), h("th", { class: "c", text: "Covered by the evidence listed" })])]),
      h("tbody", {}, MODEL_ATTRS.map(a => {
        const val = v.union[a.id];
        const label = val === true ? "Yes" : (val === "partly" ? "Partly" : "No");
        return h("tr", {}, [h("td", { text: a.label }), h("td", { class: "c", text: label })]);
      }))
    ]);
    w.appendChild(h("div", { class: "scroll" }, [tbl]));
    const lines = v.missing.map(a => a.label + " is not established by any model class you listed.");
    if (v.missing.some(a => a.id === "pharmacologic") || v.missing.some(a => a.id === "adult")) {
      lines.push("Adult pharmacologic blockade in an immunocompetent host is the experiment the book names as missing from the field. If your plan depends on an immune mechanism, this is the prerequisite.");
    }
    if (v.missing.some(a => a.id === "immunity")) {
      lines.push("Immunodeficient hosts cannot support any claim that requires immunity or a human-like stroma.");
    }
    w.appendChild(verdictBox(v.missing.length ? "stop" : "go",
      v.missing.length ? v.missing.length + " feature" + (v.missing.length === 1 ? "" : "s") + " of the clinical scenario not covered" : "All five features covered by the evidence listed",
      lines));
    w.appendChild(h("div", { class: "note", html: "<strong>A genuine negative is evidence.</strong> A well-conducted xenograft experiment that shows no effect of an administered antagonist is among the most useful data points in this literature. Record negatives in this list with the same care as positives." }));
  }
  return w;
};

views.causal = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[3]));
  w.appendChild(h("p", { class: "lede", text: "A mechanism attributed to the tumor cell but produced by the host will not respond to a drug in the way a development plan assumes. State which compartment the effect is attributed to, then answer the six checks." }));

  w.appendChild(h("fieldset", {}, [
    h("legend", { text: "Compartment the effect is attributed to" }),
    h("div", {}, COMPARTMENTS.map(c => {
      const checked = state.compartments.indexOf(c.id) >= 0;
      const input = h("input", {
        type: "checkbox", onchange: e => {
          const i = state.compartments.indexOf(c.id);
          if (e.target.checked && i < 0) state.compartments.push(c.id);
          if (!e.target.checked && i >= 0) state.compartments.splice(i, 1);
          saveState(); render();
        }
      });
      if (checked) input.checked = true;
      return h("label", { class: "check" }, [input, h("span", {}, [
        h("span", { text: c.label }), h("div", { class: "hint", text: c.note })
      ])]);
    })),
    field("What the attribution rests on", "compartmentNote", { multiline: true, placeholder: "The experiment, tissue or cohort that places the effect in that compartment" })
  ]));

  const fs = h("fieldset", {}, [h("legend", { text: "Six checks" })]);
  CAUSAL_CHECKS.forEach(c => {
    fs.appendChild(h("div", { class: "crit" }, [
      h("h4", { text: c.label }),
      radioGroup("checks." + c.id, [
        { v: "yes", label: "Yes" }, { v: "no", label: "No" }, { v: "na", label: "Not applicable here" }
      ], { inline: true }),
      state.checks[c.id] === "no" ? h("p", { class: "why", text: "Consequence: " + c.consequence }) : h("p", { class: "srcnote", text: c.consequence }),
      state.checks[c.id] === "no" ? field("How the plan will address it", "checkNotes." + c.id, { multiline: true }) : null
    ]));
  });
  w.appendChild(fs);

  const nos = CAUSAL_CHECKS.filter(c => state.checks[c.id] === "no");
  if (Object.keys(state.checks).length) {
    w.appendChild(verdictBox(nos.length ? "stop" : "go",
      nos.length ? nos.length + " check" + (nos.length === 1 ? "" : "s") + " not satisfied" : "All checks answered without a gap",
      nos.map(c => c.label + " — " + c.consequence)));
  }
  if (state.compartments.indexOf("tumor") >= 0 && state.compartments.indexOf("hepatic") < 0) {
    w.appendChild(h("div", { class: "note caution", html: "<strong>Note on serum IGF-1.</strong> You have attributed the effect to the tumor cell. Serum IGF-1 reports hepatic blockade, so it will confirm that the drug was administered and absorbed, and will say nothing about activity at the tumor. Plan a tumor-level readout, or state openly that the mechanism is host-mediated and give that its own validated systemic readout." }));
  }
  return w;
};

views.modality = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[4]));
  w.appendChild(h("p", { class: "lede", text: "Each modality reaches a different compartment. Choose the one you intend to use and compare it with the compartment you named in the previous step." }));

  const tbl = h("table", {}, [
    h("thead", {}, [h("tr", {}, [h("th", { text: "Modality" }), h("th", { text: "Agents" }), h("th", { text: "Compartment reached" }), h("th", { text: "Stage" }), h("th", { text: "Pharmacodynamic readout" })])]),
    h("tbody", {}, MODALITIES.map(m => h("tr", {}, [
      h("td", { text: m.label }), h("td", { text: m.agents }),
      h("td", { text: m.reaches.map(r => (COMPARTMENTS.find(c => c.id === r) || {}).label).join("; ") }),
      h("td", { text: m.stage }), h("td", { text: m.pd })
    ])))
  ]);
  w.appendChild(h("div", { class: "scroll" }, [tbl, h("p", { class: "srcnote", text: "Sources [14, 18, 19, 20, 24, 31]." })]));

  w.appendChild(h("fieldset", {}, [
    h("legend", { text: "The modality in this plan" }),
    selectField("Modality", "modality", MODALITIES.map(m => ({ v: m.id, label: m.label }))),
    field("How tumor exposure will be measured, or why it cannot be", "exposureMeasure", {
      multiline: true,
      placeholder: "Drug concentration in a biopsy where assay sensitivity allows, a validated tumor-level pharmacodynamic readout, or an imaging surrogate"
    }),
    field("If the effect may be host-mediated, the systemic readout for that mechanism", "hostMediated", { multiline: true })
  ]));

  const mod = MODALITIES.find(m => m.id === state.modality);
  if (mod) {
    const lines = [];
    const want = state.compartments || [];
    const unreached = want.filter(c => mod.reaches.indexOf(c) < 0);
    unreached.forEach(c => lines.push("You attributed the effect to the " + ((COMPARTMENTS.find(x => x.id === c) || {}).label || c) + ", which this modality does not reach."));
    if (mod.caution) lines.push(mod.caution);
    if (!state.exposureMeasure) lines.push("No measure of tumor exposure is recorded. Attempt a direct or indirect measure, or state in the plan that the therapeutic effect may be substantially host-mediated — through host IGF-1, host stroma or host vasculature — and design the readouts accordingly.");
    w.appendChild(verdictBox(lines.length ? "stop" : "go", lines.length ? "Reach and measurement gaps" : "Modality matches the compartment, and exposure is addressed", lines));
  }
  return w;
};

views.combination = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[5]));
  w.appendChild(h("p", { class: "lede", text: "Five specification questions, then the decision tree. The tree does not rank a candidate; it says whether a human study in this setting could be interpreted, and what has to exist first if it could not." }));

  const fs = h("fieldset", {}, [h("legend", { text: "The five specification questions" })]);
  SPEC_QUESTIONS.forEach(q => {
    fs.appendChild(h("div", { class: "crit" }, [
      h("h4", { text: q.label }),
      h("p", { class: "why", text: q.hint }),
      field("Your answer", "spec." + q.id, { multiline: true })
    ]));
  });
  w.appendChild(fs);

  const t = h("fieldset", {}, [h("legend", { text: "The decision tree" })]);
  TREE_QUESTIONS.forEach(q => {
    t.appendChild(h("div", { class: "crit" }, [
      h("h4", { text: q.label }),
      radioGroup("tree." + q.id, q.options),
      q.src ? h("p", { class: "srcnote", text: srcText(q.src) + "." }) : null
    ]));
  });
  w.appendChild(t);

  const v = treeVerdict();
  if (v) {
    const lines = v.blockers.map(b => b.q + ": " + b.text).concat(v.softs.map(s => s.q + ": " + s.text));
    w.appendChild(verdictBox(v.level, v.headline, lines));
  }
  return w;
};

views.biomarker = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[6]));
  w.appendChild(h("p", { class: "lede", text: "Pick the markers the plan will use and declare what each is being used for. The distinction between a prognostic and a predictive marker is where most of the field's errors live: a marker that identifies worse-prognosis patients looks like a non-response marker in a single-arm study." }));

  const fs = h("fieldset", {}, [h("legend", { text: "Markers in this plan" })]);
  const list = h("div", { class: "rowlist" });
  state.markers.forEach((m, i) => {
    const ref = MARKERS.find(x => x.id === m.id);
    list.appendChild(h("div", { class: "rowcard" }, [
      h("div", { class: "rowtop" }, [
        h("h4", { text: "Marker " + (i + 1) }),
        h("button", { class: "del", text: "Remove", onclick: () => { state.markers.splice(i, 1); saveState(); render(); } })
      ]),
      selectField("Marker", "markers." + i + ".id", MARKERS.map(x => ({ v: x.id, label: x.label }))),
      ref ? h("p", { class: "srcnote", text: ref.specimen + " · " + ref.assay + " · " + ref.repro + " · sampling: " + ref.timing + " · cellular source: " + ref.source + ". " + srcText(ref.src) + "." }) : null,
      selectField("Context of use in this plan", "markers." + i + ".cou", COU_CATEGORIES.map(c => ({ v: c.id, label: c.label }))),
      ref ? h("p", { class: "srcnote", text: "Supported today: " + ref.supportedText + ". Evidence needed for predictive use: " + ref.needed + "." }) : null,
      field("Decision this marker will drive", "markers." + i + ".use", { placeholder: "e.g. dose adjustment, eligibility, go/no-go at the end of Stage 1" })
    ]));
  });
  fs.appendChild(list);
  fs.appendChild(h("button", {
    class: "btn btn-quiet", text: "Add marker",
    onclick: () => { state.markers.push({ id: "", cou: "", use: "" }); saveState(); render(); }
  }));
  w.appendChild(fs);

  const warn = markerWarnings();
  if (warn.length) {
    w.appendChild(verdictBox("stop", warn.length + (warn.length === 1 ? " marker is being used outside the context of use its evidence supports" : " markers are being used outside the contexts of use their evidence supports"),
      warn.map(x => x.marker + " claimed as " + x.claimed + ". Supported today: " + x.supported + ". Needed: " + x.needed + ".")));
  }

  const usesPredictive = state.markers.some(m => m.cou === "predictive");
  if (usesPredictive) {
    const pf = h("fieldset", {}, [h("legend", { text: "What a predictive claim requires — all three, none optional" })]);
    PREDICTIVE_ELEMENTS.forEach(e => pf.appendChild(checkbox(e.label, "predictive." + e.id, e.note)));
    pf.appendChild(field("Where the interaction test is specified", "predictiveNote", { multiline: true, placeholder: "Protocol section, the population it is measured in, and the pre-specified cut-point" }));
    w.appendChild(pf);
    const pv = predictiveVerdict();
    if (pv) {
      w.appendChild(verdictBox(pv.ok ? "go" : "stop",
        pv.ok ? "The three elements of a predictive claim are in the plan" : "A predictive claim is not yet supportable",
        pv.missing.map(m => "Missing: " + m.label + ". " + m.note)));
    }
  }

  const det = h("details", { class: "libcard" }, [h("summary", { text: "Full specimen-to-decision table for all ten candidate markers" })]);
  const body = h("div", { class: "libbody scroll" });
  body.appendChild(h("table", {}, [
    h("thead", {}, [h("tr", {}, ["Marker", "Specimen", "Assay", "Reproducibility", "Sampling", "Source", "Supported today", "Needed for predictive use"].map(x => h("th", { text: x })))]),
    h("tbody", {}, MARKERS.map(m => h("tr", {}, [
      h("td", { text: m.label }), h("td", { text: m.specimen }), h("td", { text: m.assay }),
      h("td", { text: m.repro }), h("td", { text: m.timing }), h("td", { text: m.source }),
      h("td", { text: m.supportedText }), h("td", { text: m.needed })
    ])))
  ]));
  body.appendChild(h("p", { class: "srcnote", text: "Sources [5, 10–14, 19, 21, 23, 29, 31]." }));
  det.appendChild(body);
  w.appendChild(det);
  return w;
};

views.design = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[7]));
  w.appendChild(h("p", { class: "lede", text: "The sequence runs Stage 0 before any dosing, and every transition has a criterion. Choose the stage this plan is designing, and read the criterion that lets it end." }));

  const fs = h("fieldset", {}, [h("legend", { text: "Stage" })]);
  fs.appendChild(radioGroup("stage", STAGES.map(s => ({ v: s.id, label: s.label }))));
  const st = STAGES.find(s => s.id === state.stage);
  if (st) {
    fs.appendChild(h("div", { class: "note", html: "<strong>What this stage contains</strong><ul>" + st.contains.map(c => "<li>" + c + "</li>").join("") + "</ul><p style=\"margin:8px 0 0\"><strong>Criterion for the next transition.</strong> " + st.transition + "</p>" }));
    fs.appendChild(field("How this plan meets the transition criterion, or what is missing", "stageNote", { multiline: true }));
  }
  w.appendChild(fs);

  if (state.stage === "0") {
    w.appendChild(h("div", { class: "note", html: "<strong>Stage 0 doses no patients.</strong> It is the work that decides whether any later trial could be interpreted. A plan that skips it buys a result it cannot read." }));
  }

  if (state.stage && state.stage !== "0") {
    w.appendChild(h("fieldset", {}, [
      h("legend", { text: "Endpoints" }),
      field("Primary endpoint, defined", "endpointPrimary", { multiline: true, placeholder: state.stage === "1" ? "Toxicity, exposure and pharmacodynamics — with the pharmacodynamic endpoint defined by assay, specimen and sampling window" : "A pre-specified clinical endpoint such as progression-free survival, with its definition" }),
      field("Supporting outcomes", "endpointSupporting", { multiline: true, placeholder: "Response duration, overall survival, quality of life" }),
      h("p", { class: "srcnote", text: "Endpoint choice and definition follow the FDA oncology endpoints guidance and the BEST glossary " + srcText([29, 30]) + "." })
    ]));
    const sf = h("fieldset", {}, [h("legend", { text: "Stopping triggers, pre-specified before enrollment" })]);
    sf.appendChild(h("ul", {}, STOPPING_TRIGGERS.map(t => h("li", { text: t }))));
    sf.appendChild(field("Numerical boundaries, set from the backbone, expected event rates and assay variation", "stoppingNumbers", {
      multiline: true, placeholder: "Enter your boundaries and the basis for each. The tool supplies no numbers here."
    }));
    if (!state.stoppingNumbers) sf.appendChild(h("p", { class: "hint", text: "Left empty, the exported plan records the boundaries as not yet set, rather than inventing them." }));
    w.appendChild(sf);
  }

  const p3 = h("fieldset", {}, [h("legend", { text: "Would a phase III proposal be justified? Four conditions, all required" })]);
  PHASE3_CONDITIONS.forEach(c => p3.appendChild(checkbox(c.label, "phase3." + c.id)));
  w.appendChild(p3);
  const met = PHASE3_CONDITIONS.filter(c => state.phase3[c.id]).length;
  if (met) {
    w.appendChild(verdictBox(met === PHASE3_CONDITIONS.length ? "go" : "stop",
      met === PHASE3_CONDITIONS.length ? "All four conditions met" : met + " of 4 conditions met — a proposal lacking any one is premature",
      PHASE3_CONDITIONS.filter(c => !state.phase3[c.id]).map(c => "Not met: " + c.label)));
    if (met < PHASE3_CONDITIONS.length) {
      w.appendChild(h("p", { class: "srcnote", text: "The field's history at the IGF-1R node is the argument for treating these as conditions rather than preferences " + srcText([9]) + "." }));
    }
  }
  return w;
};

views.prevention = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[8]));
  w.appendChild(h("p", { class: "lede", text: "Prevention changes the arithmetic, because the population is not ill and the exposure is long. This worksheet computes absolute benefit from the numbers you enter; it supplies none of them." }));

  w.appendChild(h("fieldset", {}, [
    h("legend", { text: "Which prevention question" }),
    radioGroup("prevention.question", PREVENTION_QUESTIONS.map(q => ({ v: q.id, label: q.label + (q.note ? " — " + q.note : "") }))),
    selectField("Endpoint and its horizon", "prevention.endpoint", PREVENTION_ENDPOINTS.map(e => ({ v: e.id, label: e.outcome + " (" + e.horizon + ")" }))),
    (function () {
      const e = PREVENTION_ENDPOINTS.find(x => x.id === state.prevention.endpoint);
      return e ? h("p", { class: "srcnote", text: "Demonstrates: " + e.demonstrates + ". Cannot establish: " + e.cannot + ". Precedent in this field: " + e.precedent + "." }) : null;
    })(),
    field("How surveillance is controlled", "prevention.surveillance", {
      multiline: true,
      placeholder: "Comparable intervals, colonoscopy quality recorded, person-time captured, cancer mortality reported alongside incidence"
    }),
    field("How established care is preserved in every arm", "prevention.careHeld", {
      multiline: true, placeholder: "Colonoscopic surveillance with polypectomy already works. A drug must add benefit on top of it."
    })
  ]));

  const br = h("fieldset", {}, [h("legend", { text: "Benefit–risk worksheet" })]);
  const live = () => fillBR();
  br.appendChild(h("div", { class: "grid2" }, [
    field("Baseline risk of the outcome over the exposure period, percent", "br.baseline", { type: "number", min: "0", step: "0.01", placeholder: "e.g. 4", live: live }),
    field("Where that baseline comes from", "br.baselineSrc", { placeholder: "Registry, cohort or screening programme, with the population it describes" }),
    field("Relative reduction, percent", "br.rrr", { type: "number", min: "0", step: "0.1", placeholder: "e.g. 25", live: live }),
    field("Duration of exposure", "br.duration", { placeholder: "e.g. 5 years of daily subcutaneous injection" }),
    field("Denominator for the output", "br.horizonN", { type: "number", min: "1", step: "1", placeholder: "100", live: live })
  ]));
  br.appendChild(h("div", { class: "field" }, [
    h("label", { class: "fl", text: "Is the relative reduction observed or assumed?" }),
    radioGroup("br.rrrBasis", [
      { v: "assumed", label: "Assumed — not observed in this population" },
      { v: "observed", label: "Observed — give the study below" }
    ], { inline: true })
  ]));
  if (state.br.rrrBasis === "observed") {
    br.appendChild(field("The study that observed it, with its denominator and effect measure", "br.rrrSource", { multiline: true }));
  }
  w.appendChild(br);

  w.appendChild(h("div", { id: "brout" }));

  const rf = h("fieldset", {}, [
    h("legend", { text: "Harms over the same horizon" }),
    h("p", { class: "hint", text: "These are labeled effects of pegvisomant. The label does not give incidences for an oncology or prevention population, so the tool asks for the rate you will quote and where it came from. It will not supply one." })
  ]);
  LABELED_EFFECTS.forEach((e, i) => rf.appendChild(field(e + " — rate you will quote", "br.rates.r" + i, { placeholder: "Enter a rate and its source, or 'not quantified'" })));
  rf.appendChild(field("Source for those rates", "br.ratesSrc", { multiline: true, placeholder: "Label section, trial, registry or pharmacovigilance dataset" }));
  w.appendChild(rf);

  const nf = h("fieldset", {}, [h("legend", { text: "What moves the calculation" })]);
  BENEFIT_RISK_NOTES.forEach(n => nf.appendChild(h("div", { class: "crit" }, [
    h("h4", { text: n.label }), h("p", { class: "why", text: n.note })
  ])));
  w.appendChild(nf);
  return w;
};

views.falsify = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[9]));
  w.appendChild(h("p", { class: "lede", text: "For each candidate, identify one independent result that would weaken its ranking, and commit to acting on it. A plan without this is a plan that cannot be wrong, which in this field has been expensive." }));

  const fs = h("fieldset", {}, [h("legend", { text: "Commitments" })]);
  const list = h("div", { class: "rowlist" });
  state.falsify.forEach((f, i) => {
    list.appendChild(h("div", { class: "rowcard" }, [
      h("div", { class: "rowtop" }, [
        h("h4", { text: "Commitment " + (i + 1) }),
        h("button", { class: "del", text: "Remove", onclick: () => { state.falsify.splice(i, 1); saveState(); render(); } })
      ]),
      field("A result that would weaken this plan", "falsify." + i + ".result", { multiline: true, placeholder: "e.g. low or variable tumor exposure despite reproducible systemic IGF-1 suppression" }),
      field("What we will do if it occurs", "falsify." + i + ".action", { multiline: true, placeholder: "e.g. return to drug delivery, assay performance or target choice rather than escalating dose" }),
      field("Who decides, and when", "falsify." + i + ".owner", { placeholder: "Role and the review point" })
    ]));
  });
  fs.appendChild(list);
  fs.appendChild(h("button", {
    class: "btn btn-quiet", text: "Add commitment",
    onclick: () => { state.falsify.push({ result: "", action: "", owner: "" }); saveState(); render(); }
  }));
  w.appendChild(fs);

  w.appendChild(h("details", { class: "libcard" }, [
    h("summary", { text: "The book's worked examples" }),
    h("div", { class: "libbody", html:
      "<p><strong>PDAC.</strong> Low or variable tumor exposure despite reproducible systemic IGF-1 suppression. Action: return to drug delivery, assay performance or target choice rather than escalating dose [29].</p>" +
      "<p><strong>NSCLC with radiation.</strong> Failure to reproduce radiosensitization in a second cell line or with a standard fractionation. Action: deprioritize.</p>" +
      "<p><strong>Colorectal prevention.</strong> A new-user cohort with surveillance control confirming the null biochemical-control finding [3]. Action: set the prevention hypothesis aside in acromegaly.</p>" +
      "<p><strong>Lung chemo-immunotherapy.</strong> No effect of an administered antagonist in an immunocompetent model. Action: close the hypothesis.</p>" }
    )
  ]));
  return w;
};

views.library = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[10]));
  w.appendChild(h("p", { class: "lede", text: "The candidates the book works through, with the tree already applied. These are read-only reference cards: nothing here is copied into your plan, and the ranking is the book's, as of its sources. Use them to calibrate your own entries." }));
  LIBRARY.forEach(c => {
    const treeRows = TREE_QUESTIONS.map(q => h("tr", {}, [
      h("td", { text: q.label }),
      h("td", { class: "c", text: ({ yes: "Yes", partly: "Partly", no: "No" })[c.tree[q.id]] || "—" })
    ]));
    w.appendChild(h("details", { class: "libcard" }, [
      h("summary", {}, [h("span", { class: "rankpill", text: "#" + c.rank }), h("span", { text: c.label })]),
      h("div", { class: "libbody" }, [
        h("p", {}, [h("strong", { text: "Verdict. " }), document.createTextNode(c.verdict)]),
        h("p", {}, [h("strong", { text: "Strengths. " }), document.createTextNode(c.strengths)]),
        h("p", {}, [h("strong", { text: "Weaknesses. " }), document.createTextNode(c.weaknesses)]),
        h("p", {}, [h("strong", { text: "Tumor pharmacodynamic endpoint. " }), document.createTextNode(c.pd)]),
        h("div", { class: "scroll" }, [h("table", {}, [h("tbody", {}, treeRows)])]),
        h("p", { class: "srcnote", text: srcText(c.src) + ": " + c.src.map(s => SOURCES[s]).join(" ") })
      ])
    ]));
  });
  return w;
};

views.plan = function () {
  const w = h("div");
  w.appendChild(stepHead(STEPS[11]));
  w.appendChild(h("p", { class: "lede", text: "The plan below is assembled from what you entered and the gates that apply to it. Gaps are stated rather than filled." }));
  const md = buildMarkdown();
  w.appendChild(h("div", { class: "topactions", style: "margin-bottom:14px" }, [
    h("button", { class: "btn", text: "Download Markdown", onclick: () => downloadText(planFilename("md"), md) }),
    h("button", { class: "btn btn-quiet", text: "Copy to clipboard", onclick: e => copyText(md, e.target) }),
    h("button", { class: "btn btn-quiet", text: "Print", onclick: () => window.print() }),
    h("button", { class: "btn btn-quiet", text: "Download JSON", onclick: () => downloadText(planFilename("json"), JSON.stringify(state, null, 2)) })
  ]));
  w.appendChild(h("pre", { class: "out", text: md }));
  return w;
};


/* Rebuilds the benefit-risk output in place, so the figures move as the inputs
 * are typed without the page re-rendering under the cursor. */
function fillBR() {
  const out = document.getElementById("brout");
  if (!out) return;
  out.innerHTML = "";
  const bv = benefitRisk();
  if (!bv) {
    out.appendChild(h("p", { class: "hint", text: "Enter a baseline risk and a relative reduction to compute the absolute figures." }));
    return;
  }
  out.appendChild(h("div", { class: "kpis" }, [
    h("div", { class: "kpi" }, [h("div", { class: "v", text: bv.residualPct + "%" }), h("div", { class: "k", text: "Residual risk over the same period" })]),
    h("div", { class: "kpi" }, [h("div", { class: "v", text: bv.arrPct + "%" }), h("div", { class: "k", text: "Absolute risk reduction" })]),
    h("div", { class: "kpi" }, [h("div", { class: "v", text: String(bv.nnt) }), h("div", { class: "k", text: "People treated per event averted" })]),
    h("div", { class: "kpi" }, [h("div", { class: "v", text: bv.per100 }), h("div", { class: "k", text: "Events averted per 100 treated" })]),
    h("div", { class: "kpi" }, [h("div", { class: "v", text: bv.per1000 }), h("div", { class: "k", text: "Events averted per 1,000 treated" })])
  ]));
  out.appendChild(h("div", { class: bv.basis === "assumed" ? "note caution" : "note", html: bv.basis === "assumed"
    ? "<strong>The relative effect is assumed, not observed.</strong> Every figure above inherits that assumption and must be presented with it. The book's worked example is illustrative in exactly this way: the same 25 percent relative reduction turns a 4 percent five-year risk into 3 percent \u2014 one event averted per 100 people treated \u2014 and a 1 percent risk into 0.75 percent, one event averted per 400."
    : "<strong>Observed effect.</strong> State the effect measure by name (HR, IRR, OR) and the population it was observed in, since transportability to your population is itself an assumption." }));
}

/* The acceptance gate. Shown until the terms are acknowledged in this browser;
 * acknowledgement is recorded locally and nothing is transmitted. */
const GATE_KEY = "ghr-terms-accepted-v1";
function initGate() {
  const gate = document.getElementById("gate");
  if (!gate) return;
  let accepted = false;
  try { accepted = localStorage.getItem(GATE_KEY) === "1"; } catch (e) { /* private mode */ }
  if (accepted) return;
  gate.hidden = false;
  const box = document.getElementById("gate-ok");
  const go = document.getElementById("gate-begin");
  box.addEventListener("change", () => { go.disabled = !box.checked; });
  go.addEventListener("click", () => {
    if (!box.checked) return;
    try { localStorage.setItem(GATE_KEY, "1"); } catch (e) { /* ignore */ }
    gate.hidden = true;
  });
}
initGate();

/* ---------------- shell ---------------- */

function render() {
  const nav = document.getElementById("stepnav");
  nav.innerHTML = "";
  STEPS.forEach((s, i) => {
    const b = h("button", { class: s.id === current ? "on" : "", onclick: () => { current = s.id; render(); window.scrollTo(0, 0); } }, [
      h("span", { class: "num", text: String(i + 1).padStart(2, "0") }),
      h("span", { text: s.label }),
      stepFilled(s.id) ? h("span", { class: "tick", text: "✓" }) : null
    ]);
    nav.appendChild(b);
  });

  const main = document.getElementById("main");
  main.innerHTML = "";
  main.appendChild(views[current]());
  if (current === "prevention") fillBR();

  const i = STEPS.findIndex(s => s.id === current);
  main.appendChild(h("div", { class: "nav" }, [
    i > 0 ? h("button", { class: "btn btn-quiet", text: "← " + STEPS[i - 1].label, onclick: () => { current = STEPS[i - 1].id; render(); window.scrollTo(0, 0); } }) : h("span"),
    i < STEPS.length - 1 ? h("button", { class: "btn", text: STEPS[i + 1].label + " →", onclick: () => { current = STEPS[i + 1].id; render(); window.scrollTo(0, 0); } }) : h("span")
  ]));
}

/* Text size. Everything on the page is sized in rem, so moving the root size
 * moves the whole interface together. The choice is remembered. */
const TEXT_SIZES = [18, 20, 22, 25];
function applyTextSize() {
  let n = parseInt(localStorage.getItem("ghr-text-size") || "18", 10);
  if (TEXT_SIZES.indexOf(n) < 0) n = 18;
  document.documentElement.style.fontSize = n + "px";
  const b = document.getElementById("btn-text");
  if (b) b.textContent = "Text size " + (TEXT_SIZES.indexOf(n) + 1) + "/" + TEXT_SIZES.length;
}
try { applyTextSize(); } catch (e) { /* private mode */ }
document.getElementById("btn-text").addEventListener("click", () => {
  let n = parseInt(localStorage.getItem("ghr-text-size") || "18", 10);
  const i = TEXT_SIZES.indexOf(n);
  n = TEXT_SIZES[(i + 1) % TEXT_SIZES.length];
  try { localStorage.setItem("ghr-text-size", String(n)); } catch (e) { /* ignore */ }
  applyTextSize();
});

document.getElementById("btn-save").addEventListener("click", () => downloadText(planFilename("json"), JSON.stringify(state, null, 2)));
document.getElementById("btn-reset").addEventListener("click", () => {
  if (confirm("Start a new plan? The current one is cleared from this browser. Save it first if you want to keep it.")) {
    state = blankState(); saveState(); current = "setup"; render();
  }
});
document.getElementById("file-load").addEventListener("change", e => {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const obj = JSON.parse(r.result);
      if (!obj || typeof obj !== "object") throw new Error("not an object");
      state = Object.assign(blankState(), obj);
      saveState(); current = "setup"; render();
    } catch (err) {
      alert("That file could not be read as a saved plan.");
    }
    e.target.value = "";
  };
  r.readAsText(f);
});

render();
