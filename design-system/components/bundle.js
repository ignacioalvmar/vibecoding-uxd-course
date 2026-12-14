/* @ds-bundle: {"format":4,"namespace":"VCUX","components":[{"name":"PathwayTabs"},{"name":"Step"},{"name":"Mark"},{"name":"CodeBlock"},{"name":"ModelOutput"},{"name":"InteractiveFrame"},{"name":"Slider"},{"name":"Toggle"},{"name":"Button"},{"name":"CheckQuestion"},{"name":"StatusBadge"},{"name":"UnitCard"},{"name":"PaidOffer"},{"name":"CiteBox"},{"name":"Certificate"},{"name":"Icon"}]} */
(function () {
  var R = function () { return window.React; };
  function h() { var r = R(); return r.createElement.apply(r, arguments); }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }

  var P = {
    play: "M8 5.5v13l10-6.5z",
    scroll: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4",
    deck: "M3 5h18v12H3zM8 21h8M12 17v4",
    check: "M5 12.5l4.5 4.5L19 7.5",
    cross: "M6 6l12 12M18 6L6 18",
    clock: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7v5l3 2",
    revoked: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM5.6 5.6l12.8 12.8",
    master: "M4 4h11l5 5v11H4zM15 4v5h5M8 14l2.5 2.5L16 11",
    seal: "M12 2l2.4 2.1 3.1-.4.9 3 2.8 1.5-1 3 1 3-2.8 1.5-.9 3-3.1-.4L12 22l-2.4-2.1-3.1.4-.9-3L2.8 15.8l1-3-1-3 2.8-1.5.9-3 3.1.4z",
    copy: "M9 9h11v11H9zM5 15H4V4h11v1",
    reset: "M4 4v6h6M4.5 10A8 8 0 1 1 6 16.5",
    arrow: "M5 12h14M13 6l6 6-6 6",
    hand: "M8 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V10m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.5a5 5 0 0 1-4.2-2.3L4 14.5a1.5 1.5 0 0 1 2.4-1.8L8 14.5",
    terminal: "M3 4h18v16H3zM7 9l3 3-3 3M12 15h5",
    quote: "M5 10h4v5H5zM5 10c0-3 1-4 3-5M14 10h4v5h-4zM14 10c0-3 1-4 3-5",
    heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
    key: "M14 4a6 6 0 1 1-5.2 9L4 17.8V20h3v-2h2v-2h2l1-1A6 6 0 0 1 14 4zM16 8h.01"
  };
  function Icon(p) {
    var d = P[p.name] || P.arrow;
    return h("svg", { className: cx("vc-icon", p.className), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: p.strokeWidth || 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": p.title ? undefined : true, role: p.title ? "img" : undefined, "aria-label": p.title, style: p.size ? { fontSize: p.size } : undefined }, h("path", { d: d }));
  }

  function Button(p) {
    var variant = p.variant || "secondary";
    var rest = Object.assign({}, p); delete rest.variant; delete rest.size; delete rest.icon; delete rest.iconAfter;
    return h("button", Object.assign({ type: "button" }, rest, { className: cx("vc-btn", "vc-btn-" + variant, p.size === "sm" && "vc-btn-sm", p.className) }),
      p.icon && h(Icon, { name: p.icon }), p.children, p.iconAfter && h(Icon, { name: p.iconAfter }));
  }

  var WAYS = [
    { id: "watch", name: "Watch", icon: "play" },
    { id: "explore", name: "Explore", icon: "scroll" },
    { id: "master", name: "Master", icon: "master" }
  ];
  function PathwayTabs(p) {
    var r = R(); var st = r.useState(p.defaultActive || "explore"); var active = p.active || st[0];
    var meta = p.meta || {};
    function set(id) { st[1](id); p.onChange && p.onChange(id); }
    function key(e, i) {
      var n = e.key === "ArrowRight" ? (i + 1) % 3 : e.key === "ArrowLeft" ? (i + 2) % 3 : -1;
      if (n >= 0) { e.preventDefault(); set(WAYS[n].id); var b = e.currentTarget.parentNode.children[n]; b && b.focus(); }
    }
    return h("div", { className: "vc-tabs", role: "tablist", "aria-label": p.label || "Ways into this unit" },
      WAYS.map(function (w, i) {
        var on = active === w.id;
        return h("button", { key: w.id, role: "tab", "aria-selected": on, tabIndex: on ? 0 : -1, className: "vc-tab", onClick: function () { set(w.id); }, onKeyDown: function (e) { key(e, i); } },
          h("span", { className: "vc-tab-icon" }, h(Icon, { name: w.icon })),
          h("span", { className: "vc-tab-name" }, w.name),
          h("span", { className: "vc-tab-meta" }, meta[w.id] || ""));
      }));
  }

  function Step(p) {
    var deck = p.mode === "deck";
    return h("section", { className: cx("vc-step", deck && "vc-step-deck", p.className), "aria-labelledby": p.id ? p.id + "-t" : undefined, style: p.style },
      h("div", { className: "vc-step-head" },
        h("span", { className: "vc-label" }, p.eyebrow),
        p.index != null && h("span", { className: "vc-label" }, String(p.index).padStart(2, "0") + " / " + String(p.total).padStart(2, "0"))),
      h("h2", { className: "vc-step-title", id: p.id ? p.id + "-t" : undefined }, p.title),
      h("div", { className: "vc-step-body" },
        h("div", { className: "vc-prose" }, p.children),
        p.figure && h("figure", { className: "vc-step-figure" }, p.figure, p.caption && h("figcaption", null, p.caption))),
      deck && h("div", { className: "vc-step-foot" },
        h("span", { className: "vc-meta" }, p.author || "Prof. Dr. Ignacio Alvarez"),
        h("span", { className: "vc-label" }, "vibecoding.hcis.ai")));
  }

  function Mark(p) { return h("mark", { className: "vc-mark" }, p.children); }

  function CodeBlock(p) {
    var r = R(); var c = r.useState(false);
    var prompt = p.kind === "prompt";
    function copy() { try { navigator.clipboard.writeText(p.text || (typeof p.children === "string" ? p.children : "")); } catch (e) {} c[1](true); setTimeout(function () { c[1](false); }, 1400); }
    return h("div", { className: cx("vc-code", prompt && "vc-code-prompt") },
      h("div", { className: "vc-code-head" },
        h("span", { className: "vc-label" }, prompt ? "Prompt" + (p.label ? " / " + p.label : "") : (p.lang || "Code")),
        h(Button, { variant: "quiet", size: "sm", icon: c[0] ? "check" : "copy", onClick: copy, "aria-label": "Copy" }, c[0] ? "Copied" : "Copy")),
      h("pre", null, h("code", null, p.children)));
  }

  function ModelOutput(p) {
    return h("figure", { className: "vc-mo", style: { margin: 0 }, "aria-label": "Model output" + (p.model ? " from " + p.model : "") },
      h("div", { className: "vc-mo-head" },
        h("span", { className: "vc-mo-tag vc-label", style: { color: "var(--machine)" } }, h(Icon, { name: "terminal" }), "Model output"),
        h("span", { className: "vc-mo-model" }, [p.model, p.date].filter(Boolean).join(", "))),
      h("div", { className: "vc-mo-body" }, p.children),
      p.note && h("figcaption", { className: "vc-mo-note" }, p.note));
  }

  function InteractiveFrame(p) {
    return h("figure", { style: { margin: 0 } },
      h("div", { className: "vc-ix", role: "group", "aria-label": "Interactive: " + p.title },
        h("div", { className: "vc-ix-head" },
          h("span", { className: "vc-ix-title" },
            h("span", { className: "vc-ix-tag vc-label", style: { color: "var(--touch)" } }, h(Icon, { name: "hand" }), "Interactive"),
            h("b", null, p.title)),
          p.onReset !== false && h(Button, { variant: "quiet", size: "sm", icon: "reset", onClick: p.onReset }, "Reset")),
        h("div", { className: "vc-ix-body", style: p.bodyStyle }, p.children),
        p.controls && h("div", { className: "vc-ix-controls" }, p.controls)),
      p.caption && h("figcaption", { className: "vc-ix-caption" }, p.caption));
  }

  var uid = 0;
  function Slider(p) {
    var r = R(); var id = r.useState(function () { return "vc-s" + (++uid); })[0];
    var min = p.min != null ? p.min : 0, max = p.max != null ? p.max : 1;
    var pct = ((p.value - min) / (max - min)) * 100;
    var shown = p.format ? p.format(p.value) : p.value;
    return h("div", { className: "vc-slider" },
      h("label", { htmlFor: id }, p.label),
      h("output", { htmlFor: id }, shown + (p.unit || "")),
      h("input", { id: id, type: "range", min: min, max: max, step: p.step || 0.01, value: p.value, style: { "--p": pct + "%" }, onChange: function (e) { p.onChange && p.onChange(parseFloat(e.target.value)); }, "aria-valuetext": shown + (p.unit || "") }));
  }

  function Toggle(p) {
    return h("button", { type: "button", role: "switch", "aria-checked": !!p.checked, className: "vc-toggle", onClick: function () { p.onChange && p.onChange(!p.checked); } },
      h("span", { className: "vc-toggle-track" }), p.label);
  }

  var STATUS = {
    correct: { icon: "check", word: "Correct" },
    incorrect: { icon: "cross", word: "Not quite" },
    passed: { icon: "check", word: "Passed" },
    review: { icon: "clock", word: "In review" },
    revoked: { icon: "revoked", word: "Revoked" }
  };
  function StatusBadge(p) {
    var s = STATUS[p.status] || STATUS.review;
    return h("span", { className: "vc-badge vc-badge-" + p.status }, h(Icon, { name: s.icon, strokeWidth: 2.25 }), h("span", null, p.children || s.word));
  }

  function CheckQuestion(p) {
    var r = R(); var st = r.useState(null); var pick = st[0];
    var chosen = (p.options || []).filter(function (o) { return o.id === pick; })[0];
    return h("div", { className: "vc-check" },
      h("fieldset", null,
        h("legend", null, h("span", { className: "vc-label", style: { display: "block", marginBottom: 8 } }, p.eyebrow || "Quick check"), p.question),
        (p.options || []).map(function (o, i) {
          var state = pick === o.id ? (o.correct ? "correct" : "incorrect") : undefined;
          return h("button", { key: o.id, type: "button", className: "vc-opt", "data-state": state, "aria-pressed": pick === o.id, onClick: function () { st[1](o.id); } },
            h("span", { className: "vc-opt-key" }, String.fromCharCode(65 + i)), h("span", null, o.text));
        })),
      h("div", { "aria-live": "polite" }, chosen && h("div", { className: "vc-feedback" },
        h(StatusBadge, { status: chosen.correct ? "correct" : "incorrect" }),
        h("span", null, chosen.feedback))));
  }

  function UnitCard(p) {
    return h("a", { className: "vc-unit", href: p.href || "#" },
      h("span", { className: "vc-unit-num" }, String(p.number).padStart(2, "0")),
      h("span", null,
        h("span", { className: "vc-label", style: { display: "block", marginBottom: 4 } }, p.module),
        h("h3", null, p.title),
        h("p", null, p.summary),
        h("span", { className: "vc-unit-ways vc-meta" },
          h("span", null, h(Icon, { name: "play" }), p.watch),
          h("span", null, h(Icon, { name: "scroll" }), p.explore),
          h("span", null, h(Icon, { name: "master" }), p.master)),
        p.progress != null && h("span", { className: "vc-progress", role: "progressbar", "aria-valuenow": Math.round(p.progress * 100), "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": "Progress", style: { display: "block" } }, h("i", { style: { width: p.progress * 100 + "%" } }))));
  }

  var OFFER = { certificate: "seal", pass: "key", donate: "heart" };
  function PaidOffer(p) {
    return h("aside", { className: "vc-offer", "aria-label": p.title },
      h("span", { className: "vc-offer-icon" }, h(Icon, { name: OFFER[p.kind] || "seal" })),
      h("span", null, h("b", null, p.title), h("p", null, p.children)),
      h("span", { style: { display: "grid", justifyItems: "end", gap: 4 } },
        p.price && h("span", { className: "vc-offer-price" }, p.price),
        h(Button, { variant: "seal", size: "sm" }, p.action || "Learn more")));
  }

  function CiteBox(p) {
    var r = R(); var st = r.useState("apa"); var f = st[0];
    var formats = p.formats || {};
    return h("div", { className: "vc-cite" },
      h("div", { className: "vc-cite-head" },
        h("span", { className: "vc-label" }, h(Icon, { name: "quote" }), " Cite this unit"),
        h("span", { className: "vc-cite-fmt", role: "group", "aria-label": "Citation format" },
          Object.keys(formats).map(function (k) { return h("button", { key: k, type: "button", "aria-pressed": f === k, onClick: function () { st[1](k); } }, k); }),
          h(Button, { variant: "quiet", size: "sm", icon: "copy", onClick: function () { try { navigator.clipboard.writeText(formats[f]); } catch (e) {} } }, "Copy"))),
      h("p", { className: "vc-cite-text", style: f === "bibtex" ? { fontFamily: "var(--font-mono)", fontSize: 13, lineHeight: "20px", whiteSpace: "pre-wrap" } : undefined }, formats[f]));
  }

  function Certificate(p) {
    return h("div", { className: "vc-cert", role: "img", "aria-label": "Certificate for " + p.name },
      h("div", { className: "vc-cert-grid" }),
      h("span", { className: "vc-label" }, "Certificate of completion / HCIS Lab, Technische Hochschule Ingolstadt"),
      h("p", { style: { margin: "48px 0 0", font: "italic 16px/22px var(--font-serif)", color: "var(--ink-muted)" } }, "This certifies that"),
      h("p", { className: "vc-cert-name" }, p.name),
      h("p", { className: "vc-cert-course" }, "completed ", h("b", { style: { fontWeight: 600 } }, "Vibecoding for UX Designers"), ", " + (p.scope || "all units, mastery checks and the capstone project") + "."),
      h("div", { className: "vc-cert-foot" },
        h("div", null, h("div", { className: "vc-cert-sign" }, "Prof. Dr. Ignacio Alvarez"), h("div", { className: "vc-meta" }, "Course author, HCIS Lab")),
        h("div", null, h("div", { className: "vc-cert-id" }, "Issued " + p.date), h("div", { className: "vc-cert-id" }, "ID " + p.id), h("div", { className: "vc-cert-id" }, "Verify at vibecoding.hcis.ai/verify")),
        h("div", { className: "vc-seal" }, h("span", null, h(Icon, { name: "seal", size: 22 }), h("br"), "Signed", h("br"), "Ed25519"))));
  }

  var C = window;
  C.VCUX = Object.assign(C.VCUX || {}, { Icon: Icon, Button: Button, PathwayTabs: PathwayTabs, Step: Step, Mark: Mark, CodeBlock: CodeBlock, ModelOutput: ModelOutput, InteractiveFrame: InteractiveFrame, Slider: Slider, Toggle: Toggle, StatusBadge: StatusBadge, CheckQuestion: CheckQuestion, UnitCard: UnitCard, PaidOffer: PaidOffer, CiteBox: CiteBox, Certificate: Certificate });
})();
