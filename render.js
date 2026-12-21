// Builds the page from content.js. Nothing to edit here for normal use.
(() => {
  const P = window.PORTFOLIO, { icons, doodles, swoosh } = window.ART;
  const some = (list) => Array.isArray(list) && list.length > 0;

  // el("p.note", { id: "x" }, "text", childNode, null)
  function el(spec, attrs, ...kids) {
    const [tag, ...classes] = spec.split(".");
    const node = document.createElement(tag);
    if (classes.length) node.className = classes.join(" ");
    for (const [k, v] of Object.entries(attrs || {})) if (v !== "" && v != null) node.setAttribute(k, v);
    node.append(...kids.flat(2).filter((k) => k != null && k !== "" && k !== false));
    return node;
  }
  const svg = (markup) => { const t = document.createElement("template"); t.innerHTML = markup; return t.content.firstElementChild; };
  const icon = (name) => svg(icons[name]);
  const doodle = (name, cls) => { const d = svg(doodles[name]); d.setAttribute("class", `doodle ${cls}`); return d; };
  // "a *b* c" → b in the accent colour
  const rich = (text) => String(text).split("*").map((part, i) => (i % 2 ? el("em", {}, part) : part));
  const external = (url) => (/^(mailto|tel):/.test(url) ? { href: url } : { href: url, target: "_blank", rel: "noopener" });
  const button = (spec, onclick, ...kids) => { const b = el(spec, { type: "button" }, kids); b.onclick = onclick; return b; };

  // ── Big words: each is its own drawing, letters stretched to the given proportion (width / height) ──
  const NS = "http://www.w3.org/2000/svg", ctx = document.createElement("canvas").getContext("2d"), stretch = [];
  const FONTS = { tall: "condensed 200px 'League Gothic'", wide: "200px Anton" };
  function big(text, cls, font, ratio) {
    const node = document.createElementNS(NS, "svg"), t = node.appendChild(document.createElementNS(NS, "text"));
    node.setAttribute("class", `big ${cls} f-${font}`);
    node.setAttribute("viewBox", `0 0 ${ratio * 100} 100`);
    node.setAttribute("aria-hidden", "true");
    t.textContent = text;
    stretch.push(() => {
      ctx.font = FONTS[font];
      // Safari ignores "condensed" on a canvas, so the width comes from the drawn text; the canvas only gives the side gaps.
      const m = ctx.measureText(text), k = t.getComputedTextLength() / m.width || 1;
      const left = m.actualBoundingBoxLeft * k, sx = (ratio * 100) / (left + m.actualBoundingBoxRight * k);
      t.setAttribute("transform", `translate(${left * sx} 100) scale(${sx} ${100 / ctx.measureText("H").actualBoundingBoxAscent})`);
    });
    return node;
  }
  const layout = () => stretch.forEach((f) => f());

  // ── Project details ──
  const dialog = el("dialog", { "aria-label": "Details" });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  // One picture in a row: widths follow each picture's proportions, so the row has one height
  function picture(g) {
    const img = el("img", { src: g.src, alt: g.name });
    const fig = el("figure", {}, el("a", { href: g.src, target: "_blank" }, img), el("figcaption", {}, el("b", {}, g.name), g.text && el("span", {}, g.text), g.spec && el("small", {}, g.spec)));
    const fit = () => fig.style.setProperty("--ar", img.naturalWidth / img.naturalHeight || 1);
    if (img.complete) fit(); else img.onload = fit;
    return fig;
  }
  const gallery = (rows) => some(rows) && el("div.gallery", {}, rows.map((row) => el("div.g-row", {}, row.map(picture))));
  const chapter = (s) => el("section.chapter", {}, el("h4", {}, s.title), el("div.chapter-in", {},
    s.image && el("img.wide", { src: s.image.src, alt: s.image.name }),
    (s.text || []).map((t) => el("p", {}, t)),
    some(s.words) && el("ul.moods", {}, s.words.map((w) => el("li", {}, w))),
    some(s.pairs) && el("dl.pairs", {}, s.pairs.map((x) => el("div", {}, el("dt", {}, x.name), el("dd", {}, x.text)))),
    some(s.swatches) && el("ul.swatches", {}, s.swatches.map((c) => { const chip = el("span.chip", {}); chip.style.background = c.hex; return el("li", {}, chip, el("b", {}, c.name), el("span", {}, c.hex), el("p", {}, c.text)); })),
    gallery(s.gallery),
    s.deck && el("div.deck", {}, el("a", { href: s.deck.file, target: "_blank" }, el("img", { src: s.deck.cover, alt: "First slide of the presentation" })),
      el("div", {}, el("p", {}, s.deck.note), el("a.pill", { href: s.deck.file, target: "_blank" }, s.deck.button, icon("arrow"))))));

  function openProduct(i) {
    const p = P.products[i], go = (d) => () => openProduct((i + d + P.products.length) % P.products.length);
    const close = button("button.round", () => dialog.close(), icon("close")), back = button("button.round.back", go(-1), icon("arrow")), next = button("button.round", go(1), icon("arrow"));
    close.setAttribute("aria-label", "Close"); back.setAttribute("aria-label", "Previous project"); next.setAttribute("aria-label", "Next project");
    dialog.replaceChildren(el("div.dialog-in", {}, el("div.dialog-close", {}, close),
      p.flag && el("p.flag", {}, icon("star"), p.flag),
      el("h3", {}, p.name), el("p.type", {}, p.type), el("p.lead", {}, p.tagline),
      some(p.facts) && el("dl.facts", {}, p.facts.map((f) => el("div", {}, el("dt", {}, f.label), el("dd", {}, f.value)))),
      (p.story || []).map(chapter), gallery(p.gallery),
      el("div.dialog-foot", {}, back, next)));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function openCertificate(c) {
    const close = button("button.round", () => dialog.close(), icon("close"));
    close.setAttribute("aria-label", "Close");
    dialog.replaceChildren(el("div.dialog-in", {}, el("div.dialog-close", {}, close),
      el("h3", {}, c.name), el("p.type", {}, c.place),
      el("a", { href: c.image, target: "_blank" }, el("img.wide.whole", { src: c.image, alt: `Certificate: ${c.name}` }))));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  // ── Sections ──
  const hero = () => el("header.hero", {},
    el("div.top", {}, el("span.logo", { "aria-hidden": "true" }, P.initials), el("p.headline", {}, P.headline.map((t) => el("span", {}, t))),
      el("span.rule", { "aria-hidden": "true" }, icon("spark")), P.available && el("p.available", {}, P.available)),
    el("h1.sr", {}, `${P.fullName}, ${P.headline.join(" ")}`),
    el("div.stage", {}, big(P.bigName, "name", "tall", 2.12),
      el("div.portrait", {}, doodle("burst", "d1"), doodle("star", "d2 ice"), el("img", { src: P.photo, alt: P.fullName }), doodle("star", "d3 yellow")),
      big(P.bigWord, "word", "wide", 3.72)),
    el("div.under", {}, el("div.slogan", {}, el("span.bolt", {}, icon("bolt")), el("p", {}, P.slogan.map((s) => el("span", {}, rich(s))))),
      el("p.say", {}, P.note),
      el("div.sign", { "aria-hidden": "true" }, el("span", {}, P.initials.toLowerCase().split("").join(".") + "."), svg(swoosh)),
      el("ul.tags", {}, P.tags.map((t) => el("li", {}, t)))));

  function work() {
    const [first, ...rest] = P.products;
    const feature = button("button.feature", () => openProduct(0),
      el("span.frame", {}, el("img", { src: first.cover, alt: first.coverAlt })),
      first.seal && el("span.seal", {}, svg(doodles.seal), el("b", {}, first.seal.map((t) => el("span", {}, t)))),
      el("span.feature-text", {}, el("span", {}, el("b", {}, first.name), el("span", {}, first.type)), el("span.pill", {}, first.button, icon("arrow"))));
    const cards = rest.map((p, i) => button("button.card", () => openProduct(i + 1),
      el("span.frame", {}, el("img", { src: p.cover, alt: p.coverAlt })), el("b", {}, p.name), el("span", {}, p.type)));
    return el("section.work", { id: "work" }, el("h2", {}, rich(P.workTitle), doodle("star", "yellow")), feature, el("div.cards", {}, cards));
  }

  const me = () => el("div.me", {},
    el("section.about", { id: "about" }, doodle("heart", "a1"), doodle("star", "a2 yellow"), el("h2", {}, rich(P.aboutTitle)), el("p", {}, P.about),
      P.aboutLink && P.aboutLink.url && el("a.pill.dark", external(P.aboutLink.url), P.aboutLink.label, icon("arrow"))),
    some(P.skills) && el("section.tools", {}, el("h2", {}, rich(P.skillsTitle)),
      el("ul", {}, P.skills.map((s) => el("li", {}, el("span.badge", { "aria-hidden": "true" }, s.icon), el("div", {}, el("b", {}, s.name), el("p", {}, s.text)))))));

  const process = () => some(P.process) && el("section.process", {}, el("h2", {}, rich(P.processTitle)),
    el("ol", {}, P.process.map((s, i) => el("li", {}, el("span.num", {}, i + 1), icon(s.icon), el("b", {}, s.name), el("p", {}, s.text)))));

  const education = () => some(P.education) && el("section.education", { id: "education" }, el("h2", {}, rich(P.educationTitle)),
    el("ul", {}, P.education.map((c) => el("li", {}, el("span.medal", {}, icon("award")),
      c.image && button("button.certificate", () => openCertificate(c), el("img", { src: c.image, alt: `Open the certificate: ${c.name}` })),
      el("h3", {}, c.name), el("span", {}, c.place), el("p", {}, c.text),
      c.project != null && button("button.link", () => openProduct(c.project), c.projectLabel, icon("arrow"))))));

  function qrBox(url) {
    const grid = url && window.makeQR(url);
    if (!grid) return null;
    const n = grid.length, d = grid.flatMap((row, y) => row.map((on, x) => (on ? `M${x + 3} ${y + 3}h1v1h-1z` : ""))).join("");
    return el("a.qr", { ...external(url), "aria-label": P.contact.qrText }, svg(`<svg viewBox="0 0 ${n + 6} ${n + 6}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#06013f" d="${d}"/></svg>`), el("span", {}, P.contact.qrText));
  }
  const connect = () => {
    const c = P.contact, row = (name, node) => el("li", {}, icon(name), node);
    return el("footer.connect", { id: "contact" }, el("h2", {}, P.closing.map((t) => el("span", {}, rich(t)))),
      el("ul.lines", {},
        c.email && row("mail", el("a", { href: `mailto:${c.email}` }, c.email)),
        c.phone && row("phone", el("a", { href: `tel:${c.phone.replace(/\s/g, "")}` }, c.phone)),
        c.discord && row("discord", el("span", {}, el("span.sr", {}, "Discord: "), c.discord)),
        c.location && row("pin", el("span", {}, c.location)),
        c.site && row("globe", el("a", external(c.site), c.site.replace(/^https?:\/\//, ""))),
        c.status && row("dot", el("span", {}, c.status)),
        (c.social || []).map((s) => row(s.icon, el("a", external(s.url), s.url.replace(/^https?:\/\/(www\.)?/, ""))))),
      el("div.scan", {}, doodle("star", "s1 ice"), qrBox(c.qr || c.site)));
  };

  document.title = `${P.fullName} – ${P.headline[0]}`;
  const page = el("div.page", {}, hero(), el("main", {}, work(), me(), process(), education(), P.quote && el("blockquote", {}, el("p", {}, rich(P.quote)))), connect());
  const sheet = el("div.sheet", {}, page);
  document.getElementById("app").replaceWith(sheet, dialog);

  // Ctrl+P → PDF: print size follows the page height (one tall page).
  const pageSize = document.head.appendChild(el("style"));
  const sizeForPrint = () => {
    sheet.style.width = "1240px";
    pageSize.textContent = `@page { size: 1240px ${Math.ceil(page.scrollHeight) + 2}px; margin: 0; }`;
    sheet.style.width = "";
  };
  layout();
  Promise.all([document.fonts.load("200px Anton", "Aạ"), document.fonts.load("condensed 200px 'League Gothic'", "Aạ"), document.fonts.ready]).then(() => { layout(); sizeForPrint(); });
  addEventListener("load", sizeForPrint);
  if (/^#project-\d$/.test(location.hash)) openProduct(+location.hash.slice(9) - 1);
})();
