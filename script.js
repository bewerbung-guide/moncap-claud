/* =========================================================================
   MON CAP — Script principal
   - Traductions (FR / AR / Darija / EN) + RTL + mémorisation locale
   - Rendu des dossiers, services, FAQ, étapes, engagements
   - Formulaire intelligent -> message WhatsApp prérempli
   - Questionnaire « Bewerbung Ready ? », comparateur avant/après, galerie
   Les textes français statiques sont dans index.html ; les autres langues et
   les contenus dynamiques sont dans translations.js.
   ========================================================================= */
(() => {
  "use strict";
  const CFG = window.MONCAP_CONFIG || {};
  const I18N = window.MONCAP_I18N || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } }
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- Icônes */
  const ICONS = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    presentation: '<path d="M3 4h18"/><path d="M4 4v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V4"/><path d="M12 16v4M8 21l4-1 4 1"/><path d="m8 12 3-3 2 2 3-3"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pen: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M8 10h8M8 14h5"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    send: '<path d="M21 3 10 14"/><path d="M21 3 14.5 21l-4.5-7-7-4.5z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 15v2"/>',
    fingerprint: '<path d="M12 11v2a9 9 0 0 1-1.6 5.2"/><path d="M8.6 7.3A5 5 0 0 1 17 11v1.6"/><path d="M7 11a5 5 0 0 1 .5-2.2"/><path d="M7 14.5V11"/><path d="M17 16a17 17 0 0 1-.7 3.2"/><path d="M4.6 8.6A8.5 8.5 0 0 1 19.6 9"/><path d="M14 12.5a12 12 0 0 1-1.4 7"/><path d="M4 14v-3"/><path d="M20.2 12.5v.8"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.8 3.3 7.9 7.5 9 4.2-1.1 7.5-4.2 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    navigation: '<path d="M12 2.5 19 21l-7-4.2L5 21z"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    list: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7.5 16v-4M12 16V8M16.5 16v-6"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    handshake: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/><path d="M8 12.5 10.5 15 16 9.5"/>',
    message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 14.5h5"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>',
    whatsapp: '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.2c.2-.3.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c-.1.1-.2.3-.1.5.6 1.1 1.4 1.9 2.5 2.5.2.1.4.1.5-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5 0 .6-.3 1.2-.8 1.5-.6.4-1.4.5-2.3.2-1.5-.5-3-1.5-4.1-2.9-.8-1-1.3-2-1.4-2.9 0-.7.2-1.4.6-1.7z" fill="currentColor" stroke="none"/>'
  };
  const icon = (n) => `<svg class="ic ic-${n}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n] || ""}</svg>`;

  /* --------------------------------------------------------------- Drapeaux */
  const euStars = (() => {
    let s = "";
    for (let k = 0; k < 12; k++) {
      const a = (k * 30 - 90) * Math.PI / 180;
      const cx = 15 + 6 * Math.cos(a), cy = 10 + 6 * Math.sin(a);
      let p = "";
      for (let j = 0; j < 10; j++) {
        const r = j % 2 ? .38 : .95, b = (j * 36 - 90) * Math.PI / 180;
        p += (j ? "L" : "M") + (cx + r * Math.cos(b)).toFixed(2) + " " + (cy + r * Math.sin(b)).toFixed(2);
      }
      s += `<path d="${p}Z"/>`;
    }
    return s;
  })();
  const FLAGS = {
    ma: '<rect width="30" height="20" fill="#C1272D"/><path d="M15 6.1 17.47 13.7 11.01 9 18.99 9 12.53 13.7Z" fill="none" stroke="#006233" stroke-width=".85" stroke-linejoin="round"/>',
    de: '<rect width="30" height="20" fill="#FFCE00"/><rect width="30" height="13.34" fill="#DD0000"/><rect width="30" height="6.67" fill="#000"/>',
    ca: '<rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#D52B1E"/><rect x="22.5" width="7.5" height="20" fill="#D52B1E"/><path d="M15 4.6 16.1 6.8 17.4 6.2 17 9 19.2 7.7 19.7 8.9 21.1 8.6 20.4 10.9 21.2 11.4 18.1 13.8 18.5 15 15.4 14.6 15.5 17H14.5L14.6 14.6 11.5 15 11.9 13.8 8.8 11.4 9.6 10.9 8.9 8.6 10.3 8.9 10.8 7.7 13 9 12.6 6.2 13.9 6.8Z" fill="#D52B1E"/>',
    fr: '<rect width="30" height="20" fill="#EF4135"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055A4"/>',
    it: '<rect width="30" height="20" fill="#CE2B37"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#009246"/>',
    es: '<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',
    eu: `<rect width="30" height="20" fill="#003399"/><g fill="#FFCC00">${euStars}</g>`
  };
  const flag = (c) => `<svg class="flag" viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">${FLAGS[c] || ""}</svg>`;

  /* --------------------------------------------------------- Langue & textes */
  const LANGS = ["fr", "ar", "dar", "en"];
  const FR_STATIC = {}, FR_ARIA = {}, FR_PH = {};
  $$("[data-i18n]").forEach((el) => { FR_STATIC[el.dataset.i18n] = el.innerHTML.trim(); });
  $$("[data-i18n-aria]").forEach((el) => { FR_ARIA[el.dataset.i18nAria] = el.getAttribute("aria-label") || FR_STATIC[el.dataset.i18nAria] || ""; });
  $$("[data-i18n-ph]").forEach((el) => { FR_PH[el.dataset.i18nPh] = el.getAttribute("placeholder") || ""; });

  let lang = "fr";
  const pack = () => I18N[lang] || I18N.fr;
  const t = (k) => (pack().static && pack().static[k]) ?? FR_STATIC[k] ?? (I18N.fr.static && I18N.fr.static[k]) ?? "";
  const ui = (k) => (pack().ui && pack().ui[k]) ?? I18N.fr.ui[k] ?? k;
  const data = (k) => (pack().data && pack().data[k]) ?? I18N.fr.data[k];

  function applyStatic() {
    $$("[data-i18n]").forEach((el) => {
      const v = lang === "fr" ? FR_STATIC[el.dataset.i18n] : t(el.dataset.i18n);
      if (v) el.innerHTML = v;
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const k = el.dataset.i18nAria;
      const v = lang === "fr" ? FR_ARIA[k] : (pack().static[k] || t(k) || FR_ARIA[k]);
      if (v) el.setAttribute("aria-label", v.replace(/<[^>]+>/g, ""));
    });
    $$("[data-i18n-ph]").forEach((el) => {
      const k = el.dataset.i18nPh;
      el.setAttribute("placeholder", lang === "fr" ? FR_PH[k] : (pack().static[k] || FR_PH[k]));
    });
    $$("abbr").forEach((a) => a.setAttribute("title", ui("required")));
    splitText();
    const m = pack().meta || I18N.fr.meta;
    document.title = m.title;
    const md = $('meta[name="description"]'); if (md) md.setAttribute("content", m.description);
  }

  function setLang(l, save = true) {
    if (!LANGS.includes(l) || !I18N[l]) l = "fr";
    lang = l;
    const p = pack();
    document.documentElement.lang = p.htmlLang;
    document.documentElement.dir = p.dir;
    const formState = snapshotForm();
    applyStatic();
    renderAll();
    restoreForm(formState);
    $(".lang-cur").textContent = p.short;
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-current", b.dataset.lang === l ? "true" : "false"));
    if (save) store.set("moncap_lang", l);
    if (!$("#wa-result").hidden && lastMessage) showResult(buildMessage(), false);
  }

  /* ----------------------------------------------------------- Configuration */
  const waBase = () => `https://wa.me/${String(CFG.whatsappNumber || "").replace(/\D/g, "")}`;
  function applyConfig() {
    $$(".cfg-wa-link").forEach((a) => { a.href = waBase(); });
    $$(".cfg-wa-display").forEach((s) => { s.textContent = CFG.whatsappDisplay || ""; });
    $$(".cfg-mail-link").forEach((a) => { a.href = "mailto:" + (CFG.email || ""); });
    $$(".cfg-mail").forEach((s) => { s.textContent = CFG.email || ""; });
    $$(".cfg-ig-link").forEach((a) => { a.href = CFG.instagramUrl || "#"; });
    $$(".cfg-ig").forEach((s) => { s.textContent = CFG.instagramHandle || ""; });
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }
  const priceLabel = (key) => {
    const p = CFG.prices && CFG.prices[key];
    return (p !== null && p !== undefined && p !== "") ? ui("priceFrom").replace("{p}", `${p} ${CFG.currency || "MAD"}`) : ui("onQuote");
  };

  /* --------------------------------------------------------------- Rendus */
  const DOSSIER_ORDER = ["ma", "de", "ca", "fr", "it", "es", "eu"];
  const FLAP_WORDS = { ma: "MAROC", de: "DEUTSCHLAND", ca: "CANADA", fr: "FRANCE", it: "ITALIA", es: "ESPAÑA", eu: "EUROPA" };
  const flapHTML = (w) => [...w].map((c) => `<span class="fc" data-c="${c}">${c}</span>`).join("");
  function renderDossiers() {
    const list = data("dossiers");
    $("#dossier-grid").innerHTML = DOSSIER_ORDER.map((id) => {
      const d = list[id];
      return `<article class="brow" data-dossier="${id}">
        <span class="b-flag">${flag(id)}</span>
        <span class="flap" role="text" aria-label="${esc(d.country)}">${flapHTML(FLAP_WORDS[id])}</span>
        <div class="b-file"><strong>${esc(d.title)}</strong><small>${esc(d.short)}</small></div>
        <span class="b-docs">${esc(ui("boardDocs").replace("{n}", d.docs.length))}</span>
        <span class="b-price">${esc(priceLabel("dossier_" + id))}</span>
        <button type="button" class="b-go" data-dossier="${id}"><span>${esc(ui("discoverDossier"))}</span>${icon("arrow")}</button>
      </article>`;
    }).join("");
  }
  // Animation « tableau des départs »
  const FLAP_SET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let flapsPlayed = false;
  function playFlaps() {
    if (flapsPlayed || reduceMotion) return;
    flapsPlayed = true;
    const cells = $$("#dossier-grid .fc").map((el, k) => {
      const row = $$("#dossier-grid .brow").indexOf(el.closest(".brow"));
      const col = [...el.parentNode.children].indexOf(el);
      return { el, left: 4 + col + row * 2 + Math.floor(Math.random() * 3) };
    });
    const timer = setInterval(() => {
      let busy = 0;
      cells.forEach((c) => {
        if (!c.el.isConnected) return;
        if (c.left > 0) {
          busy++; c.left--;
          c.el.textContent = c.left ? FLAP_SET[Math.floor(Math.random() * FLAP_SET.length)] : c.el.dataset.c;
          c.el.classList.remove("tick"); void c.el.offsetWidth; c.el.classList.add("tick");
        }
      });
      if (!busy) clearInterval(timer);
    }, 60);
  }

  const SERVICE_ICONS = { cv_classic: "file", cv_ats: "scan", cv_intl: "globe", letter: "pen", requests: "briefcase", email: "mail", linkedin: "linkedin" };
  function renderServices() {
    const s = data("services");
    const cards = Object.keys(SERVICE_ICONS).map((k, i) => {
      const x = s[k];
      return `<article class="scard spot">
        <span class="sc-ghost" aria-hidden="true">${icon(SERVICE_ICONS[k])}</span>
        <div class="sc-top"><span class="sc-ic">${icon(SERVICE_ICONS[k])}</span><span class="sc-n" dir="ltr">0${i + 1} / 07</span></div>
        <h3>${esc(x.title)}</h3>
        <ul>${x.items.map((it) => `<li>${icon("check")}<span>${esc(it)}</span></li>`).join("")}</ul>
        ${x.fine ? `<p class="fine">${esc(x.fine)}</p>` : ""}
        <div class="sc-foot"><span class="price">${esc(priceLabel(k))}</span>
          <a class="btn btn-navy" href="#commande" data-order="${k}:"><span>${esc(ui("orderService"))}</span>${icon("arrow")}</a></div>
      </article>`;
    }).join("");
    const c = data("serviceCta");
    $("#service-grid").innerHTML = cards + `<article class="scard scard-cta"><span class="sc-ghost" aria-hidden="true">${icon("compass")}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>
      <a class="btn btn-sky" href="#commande" data-order="other:"><span>${esc(c.button)}</span>${icon("arrow")}</a></article>`;
  }

  function renderAcademic() {
    $("#acad-list").innerHTML = data("academic").map((i) => `<li>${icon("check")}<span>${esc(i)}</span></li>`).join("");
  }
  function renderSteps() {
    $("#timeline").innerHTML = data("steps").map((s, i) => `<li class="stop" style="--i:${i}"><span class="stop-n" dir="ltr">0${i + 1}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></li>`).join("");
  }
  const WHY_ICONS = ["fingerprint", "globe", "layout", "target", "eye", "handshake", "lock", "list"];
  function renderWhy() {
    $("#why-grid").innerHTML = data("why").map((w, i) => `<div class="why-item">${icon(WHY_ICONS[i])}<h3>${esc(w.t)}</h3><p>${esc(w.d)}</p></div>`).join("");
  }
  function renderFaq() {
    const open = $$(".faq-item.open").map((e) => e.dataset.i);
    $("#faq-list").innerHTML = data("faq").map((f, i) => `<div class="faq-item${open.includes(String(i)) ? " open" : ""}${i >= 12 ? " strong" : ""}" data-i="${i}">
      <h3><button type="button" class="faq-q" id="fq${i}" aria-expanded="${open.includes(String(i))}" aria-controls="fa${i}"><span>${esc(f.q)}</span><span class="pm" aria-hidden="true"></span></button></h3>
      <div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div><p>${esc(f.a)}</p></div></div></div>`).join("");
  }
  function renderFooter() {
    const s = data("services"), d = data("dossiers");
    const items = [
      [`#dossiers`, ui("footDossiers")],
      [`#services`, s.cv_classic.title], [`#services`, s.cv_ats.title], [`#services`, s.letter.title],
      [`#services`, s.linkedin.title], [`#academic`, ui("footPfe")], [`#dossiers`, d.de.title]
    ];
    $("#foot-services").innerHTML = items.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("");
  }
  function renderIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => { if (!el.dataset.done) { el.innerHTML = icon(el.dataset.icon); el.dataset.done = "1"; } });
    $$("[data-flag]", root).forEach((el) => { if (!el.dataset.done) { el.innerHTML = flag(el.dataset.flag); el.dataset.done = "1"; } });
  }
  // Découpe des titres en mots pour l'animation d'apparition
  function splitText() {
    $$(".split").forEach((el) => {
      const txt = el.textContent.replace(/\s+/g, " ").trim();
      if (!txt) return;
      // En RTL, les mots latins consécutifs (ex. « MON CAP ») restent groupés pour garder leur ordre
      const words = txt.split(" "), chunks = [];
      const latin = (w) => /^[A-Za-z0-9À-ÿ'’&.\-]+[?!:,.؟]*$/.test(w);
      words.forEach((w) => {
        const last = chunks[chunks.length - 1];
        if (document.documentElement.dir === "rtl" && last && latin(w) && latin(last.split(" ").pop())) chunks[chunks.length - 1] += " " + w;
        else chunks.push(w);
      });
      el.innerHTML = chunks.map((w, i) => `<span class="w"><span style="--i:${i}" dir="auto">${esc(w)}</span></span>`).join(" ");
    });
  }

  /* ------------------------------------------------------ L'instrument (boussole) */
  function renderInstrument() {
    const svg = $("#dial"); if (!svg) return;
    const C = 300, P = (r, deg) => { const a = deg * Math.PI / 180; return [(C + r * Math.sin(a)).toFixed(1), (C - r * Math.cos(a)).toFixed(1)]; };
    let g = `<g class="rot" id="dial-rot" fill="none" stroke="currentColor">
      <circle cx="300" cy="300" r="292" stroke-opacity=".5"/><circle cx="300" cy="300" r="238" stroke-opacity=".25" stroke-dasharray="2 7"/><circle cx="300" cy="300" r="150" stroke-opacity=".18"/>`;
    for (let d = 0; d < 360; d += 2) {
      const l = d % 30 === 0 ? 20 : d % 10 === 0 ? 12 : 6;
      const [x1, y1] = P(292, d), [x2, y2] = P(292 - l, d);
      g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-opacity="${d % 30 === 0 ? .9 : d % 10 === 0 ? .6 : .35}"/>`;
    }
    g += `</g><g class="rot" id="dial-num" fill="#8FB8E8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="middle">`;
    for (let d = 0; d < 360; d += 30) {
      if (d % 90 === 0) continue;
      const [x, y] = P(258, d);
      g += `<text x="${x}" y="${y}" fill-opacity=".7" transform="rotate(${d} ${x} ${y})">${String(d).padStart(3, "0")}</text>`;
    }
    [["N", 0], ["E", 90], ["S", 180], ["W", 270]].forEach(([c, d]) => {
      const [x, y] = P(258, d);
      g += `<text x="${x}" y="${y}" font-family="Syne, Manrope, sans-serif" font-size="22" font-weight="800" fill="${c === "N" ? "#FFFFFF" : "#8FB8E8"}" transform="rotate(${d} ${x} ${y})">${c}</text>`;
    });
    g += `</g><path d="M300 0 L293 -14 L307 -14 Z" fill="#8FB8E8"/>`;
    svg.innerHTML = g;
    const ids = ["ma", "de", "ca", "fr", "es", "it", "eu"];
    $("#orbit").innerHTML = ids.map((c, i) => `<span class="orbit-chip" style="--a:${Math.round(i * 360 / ids.length + 18)}deg"><b><i>${flag(c)}</i></b></span>`).join("");
  }
  function initCompass() {
    const inst = $("#instrument"), needle = $("#needle"); if (!inst) return;
    const rot = $("#dial-rot"), num = $("#dial-num"), deg = $("#ro-deg"), dir = $("#ro-dir");
    const DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    let cur = 47, target = 47, pointer = false, idleTimer = 0, running = false, visible = true;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const render = () => {
      const h = (cur % 360 + 360) % 360;
      needle.style.setProperty("--h", cur.toFixed(2) + "deg");
      deg.textContent = String(Math.round(h) % 360).padStart(3, "0") + "°";
      dir.textContent = DIRS[Math.round(h / 45) % 8];
      const sr = -window.scrollY * 0.06;
      rot.style.transform = num.style.transform = `rotate(${sr}deg)`;
    };
    if (reduceMotion) { render(); return; }
    const loop = (t) => {
      if (!visible) { running = false; return; }
      if (!pointer) target = 47 + Math.sin(t / 1700) * 22 + Math.sin(t / 530) * 3;
      const d = ((target - cur + 540) % 360) - 180;
      cur += d * 0.07;
      render();
      requestAnimationFrame(loop);
    };
    const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    if (fine) {
      window.addEventListener("pointermove", (e) => {
        if (!visible) return;
        const r = inst.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        target = (Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180 / Math.PI + 360) % 360;
        pointer = true; clearTimeout(idleTimer); idleTimer = setTimeout(() => { pointer = false; }, 2500);
        const px = Math.max(-1, Math.min(1, (e.clientX - cx) / r.width)), py = Math.max(-1, Math.min(1, (e.clientY - cy) / r.height));
        inst.style.setProperty("--px", px.toFixed(3)); inst.style.setProperty("--py", py.toFixed(3));
      }, { passive: true });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); }).observe($("#accueil"));
    }
    start();
  }
  function renderTicker() {
    const A = ["Lebenslauf", "CV ATS", "Anschreiben", "Lettre de motivation", "Présentation PFE", "CV Europass", "Carta de presentación", "Bewerbung"];
    const B = ["Lettera di presentazione", "Cover letter", "Demande de stage", "LinkedIn", "Ausbildung", "CV canadien", "Mémoire", "Dossier international"];
    const row = (arr) => { const one = arr.map((x, i) => `<span class="${i % 2 ? "o" : ""}">${esc(x)}</span>`).join(""); return one + one; };
    $("#ticker-a").innerHTML = row(A); $("#ticker-b").innerHTML = row(B);
  }

  /* ---------------------------------------------------- Options du formulaire */
  function renderFormOptions() {
    const o = data("formOptions");
    $$("select[data-opts]").forEach((sel) => {
      const list = o[sel.dataset.opts];
      const ph = sel.dataset.opts === "pfeType" || sel.dataset.opts === "deLevel" ? "" : `<option value="">${esc(ui("choose"))}</option>`;
      sel.innerHTML = ph + Object.entries(list).map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("");
    });
    $("#de-type-group").innerHTML = Object.entries(o.deType).map(([v, l]) =>
      `<button type="button" class="chip" role="radio" aria-checked="false" data-value="${v}"><span class="box"></span><span>${esc(l)}</span></button>`).join("");
    $('[data-check="deDocs"]').innerHTML = Object.entries(o.deDocs).map(([v, l]) =>
      `<label class="chip"><input type="checkbox" name="deDocs" value="${v}"><span class="box"></span><span>${esc(l)}</span></label>`).join("");
  }

  function renderAll() {
    renderDossiers(); renderServices(); renderAcademic(); renderSteps(); renderWhy(); renderFaq(); renderFooter();
    renderFormOptions(); renderQuiz(); renderIcons();
    if (flapsPlayed) $$("#dossier-grid .fc").forEach((c) => { c.textContent = c.dataset.c; });
    updateLive();
    updateConditional(); updatePrefillNote();
    if ($("#modal").open && modalState) openModal(modalState.type, modalState.id, false);
  }

  /* ------------------------------------------------------ Header & navigation */
  const header = $("#header"), burger = $(".burger"), overlay = $("#nav-overlay");
  function setMenu(open) {
    header.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    overlay.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  overlay.addEventListener("click", () => setMenu(false));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (window.innerWidth > 1240 && header.classList.contains("open")) setMenu(false); });

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("#progress").style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    const form = $("#commande").getBoundingClientRect();
    $(".wa-float").classList.toggle("hide", form.top < window.innerHeight * .6 && form.bottom > window.innerHeight * .4);
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // Scrollspy
  const navLinks = $$(".nav a[href^='#']");
  const spyIds = ["accueil", "situation", "dossiers", "services", "academic", "process", "faq", "commande"];
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spyIds.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  // Sélecteur de langue
  const langBtn = $(".lang-btn"), langList = $("#lang-list");
  const closeLang = () => { langList.hidden = true; langBtn.setAttribute("aria-expanded", "false"); };
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = langList.hidden;
    langList.hidden = !open; langBtn.setAttribute("aria-expanded", String(open));
    if (open) (langList.querySelector('[aria-current="true"]') || langList.querySelector("button")).focus();
  });
  langList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b) return;
    setLang(b.dataset.lang); closeLang(); langBtn.focus();
  });
  langList.addEventListener("keydown", (e) => {
    const items = $$("button", langList), i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#lang")) closeLang(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!langList.hidden) { closeLang(); langBtn.focus(); } if (header.classList.contains("open")) { setMenu(false); burger.focus(); } }
  });

  /* ------------------------------------------------------------------ Modale */
  const modal = $("#modal"), modalBody = $("#modal-body");
  let modalState = null, modalOpener = null;
  function fillLegal(str) {
    return esc(str).replace(/\{\{(\w+)\}\}/g, (m, k) => {
      const v = CFG.legal && CFG.legal[k];
      if (v) return esc(v);
      if (k === "email") return esc(CFG.email || "");
      if (k === "instagram") return esc(CFG.instagramHandle || "");
      if (k === "domain") return esc((CFG.domain || "").replace(/^https?:\/\//, ""));
      return `<span class="todo">${esc(ui("toComplete"))}</span>`;
    });
  }
  function openModal(type, id, focus = true) {
    modalState = { type, id };
    if (type === "dossier") {
      const d = data("dossiers")[id];
      modalBody.innerHTML = `<div class="m-head"><span class="m-flag">${flag(id)}</span><div><small>${esc(d.country)}</small><h2 id="modal-title">${esc(d.title)}</h2></div></div>
        <p class="m-intro">${esc(d.intro || d.short)}</p>
        ${d.cats ? `<p class="m-sub">${esc(ui("categories"))}</p><ul class="m-cats">${d.cats.map((c) => { const [a, b] = c.split(" — "); return `<li><b>${esc(a)}</b>${b ? " — " + esc(b) : ""}</li>`; }).join("")}</ul>` : ""}
        <p class="m-sub">${esc(ui("docsIncluded"))}</p>
        <ul class="m-docs">${d.docs.map((x) => `<li>${icon("check")}<span>${esc(x)}</span></li>`).join("")}</ul>
        ${d.note ? `<p class="m-note">${icon("shield")}<span>${esc(d.note)}</span></p>` : ""}
        <p class="m-note">${icon("fingerprint")}<span>${esc(ui("dossierPersonal"))}</span></p>
        <div class="m-foot"><span class="price">${esc(priceLabel("dossier_" + id))}</span>
        <a class="btn btn-primary" href="#commande" data-order="dossier:${id}" data-close-modal><span>${esc(d.cta)}</span>${icon("arrow")}</a></div>`;
    } else {
      const L = data("legal")[type];
      modalBody.innerHTML = `<div class="legal-doc"><h2 id="modal-title">${esc(L.title)}</h2>
        <p class="upd">${esc(ui("lastUpdate"))} : ${fillLegal("{{lastUpdate}}")}</p>
        ${L.blocks.map((b) => `<h3>${esc(b.h)}</h3>${b.p.map((p) => `<p>${fillLegal(p)}</p>`).join("")}`).join("")}</div>`;
    }
    if (!modal.open) {
      modalOpener = document.activeElement;
      if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
      document.body.style.overflow = "hidden";
    }
    if (focus) $("#modal-close").focus();
    modal.scrollTop = 0;
  }
  function closeModal() {
    if (typeof modal.close === "function" && modal.open) modal.close(); else modal.removeAttribute("open");
  }
  modal.addEventListener("close", () => { document.body.style.overflow = ""; modalState = null; if (modalOpener && modalOpener.focus) modalOpener.focus({ preventScroll: true }); });
  $("#modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* ------------------------------------------ Délégation des clics (CTA, etc.) */
  document.addEventListener("click", (e) => {
    const dos = e.target.closest("[data-dossier]");
    if (dos) { openModal("dossier", dos.dataset.dossier); return; }
    const leg = e.target.closest("[data-legal]");
    if (leg) { e.preventDefault(); openModal(leg.dataset.legal); return; }
    const ord = e.target.closest("[data-order]");
    if (ord) {
      e.preventDefault();
      const [svc, country] = (ord.dataset.order || "").split(":");
      const fromModal = ord.hasAttribute("data-close-modal");
      if (fromModal) { modalOpener = null; closeModal(); }
      setMenu(false);
      prefill(svc, country);
      goToForm();
      return;
    }
    const fq = e.target.closest(".faq-q");
    if (fq) {
      const item = fq.closest(".faq-item"), open = !item.classList.contains("open");
      item.classList.toggle("open", open); fq.setAttribute("aria-expanded", String(open));
    }
  });

  /* --------------------------------------------------------------- Formulaire */
  const form = $("#order-form");
  let prefillInfo = null, lastMessage = "";
  function goToForm() {
    $("#wa-result").hidden = true; form.hidden = false;
    const target = $("#commande");
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setTimeout(() => { const n = $("#f-name"); if (n && !n.value) n.focus({ preventScroll: true }); }, reduceMotion ? 0 : 650);
  }
  function prefill(svc, country) {
    if (svc) form.service.value = svc;
    if (country) form.country.value = country;
    else if (svc === "pfe") form.country.value = "";
    prefillInfo = svc ? { svc, country } : null;
    clearError("service"); clearError("country");
    updateConditional(); updatePrefillNote(); updateLive();
  }
  function updatePrefillNote() {
    const box = $("#prefill");
    if (!prefillInfo) { box.hidden = true; return; }
    const o = data("formOptions");
    const parts = [o.service[prefillInfo.svc]];
    if (prefillInfo.country) parts.push(o.country[prefillInfo.country]);
    $("#prefill-txt").textContent = ui("prefilled") + " " + parts.filter(Boolean).join(" — ");
    box.hidden = false;
  }
  function updateConditional() {
    const svc = form.service.value, c = form.country.value;
    const isPfe = svc === "pfe";
    const isDe = !isPfe && c === "de" && svc !== "linkedin";
    $("#cond-pfe").hidden = !isPfe;
    $("#cond-de").hidden = !isDe;
    $(".req-country").style.visibility = isPfe ? "hidden" : "visible";
    form.country.required = !isPfe;
  }
  form.service.addEventListener("change", () => { prefillInfo = null; updatePrefillNote(); updateConditional(); });
  form.country.addEventListener("change", () => { prefillInfo = null; updatePrefillNote(); updateConditional(); });

  // Boutons radio « Ausbildung / emploi / stage »
  $("#de-type-group").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$("#de-type-group .chip").forEach((c) => c.setAttribute("aria-checked", String(c === b)));
    clearError("de-type");
  });
  $("#de-type-group").addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const chips = $$("#de-type-group .chip"), i = chips.indexOf(document.activeElement);
    const n = chips[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + chips.length) % chips.length];
    n.focus(); n.click();
  });
  form.addEventListener("change", (e) => {
    if (e.target.name === "deDocs") e.target.closest(".chip").classList.toggle("on", e.target.checked);
  });

  const deType = () => { const c = $('#de-type-group .chip[aria-checked="true"]'); return c ? c.dataset.value : ""; };
  function setError(id, msg) {
    const p = $("#e-" + id); if (p) p.textContent = msg;
    const input = $("#f-" + id);
    if (input) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", "e-" + id); }
  }
  function clearError(id) {
    const p = $("#e-" + id); if (p) p.textContent = "";
    const input = $("#f-" + id); if (input) input.removeAttribute("aria-invalid");
  }
  form.addEventListener("input", (e) => { const id = (e.target.id || "").replace(/^f-/, ""); if (id) clearError(id); });

  function validate() {
    const errs = [];
    const need = (id, ok, msg) => { if (!ok) { setError(id, msg); errs.push(id); } else clearError(id); };
    need("name", form.name.value.trim().length >= 2, ui("errName"));
    const digits = form.phone.value.replace(/\D/g, "");
    need("phone", digits.length >= 9 && digits.length <= 15 && /^[+\d\s().-]+$/.test(form.phone.value.trim()), form.phone.value.trim() ? ui("errPhone") : ui("errRequired"));
    const em = form.email.value.trim();
    need("email", !em || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em), ui("errEmail"));
    need("situation", !!form.situation.value, ui("errSelect"));
    need("service", !!form.service.value, ui("errSelect"));
    need("country", !form.country.required || !!form.country.value, ui("errSelect"));
    need("goal", form.goal.value.trim().length >= 2, ui("errRequired"));
    if (!$("#cond-pfe").hidden) {
      need("pfe-field", form.pfeField.value.trim().length >= 2, ui("errRequired"));
      need("pfe-subject", form.pfeSubject.value.trim().length >= 2, ui("errRequired"));
    }
    if (!$("#cond-de").hidden) need("de-type", !!deType(), ui("errSelect"));
    need("doclang", !!form.docLang.value, ui("errSelect"));
    need("deadline", !!form.deadline.value, ui("errSelect"));
    need("consent", form.consent.checked, ui("errConsent"));
    return errs;
  }

  function buildMessage(live = false) {
    const o = data("formOptions"), W = data("wa");
    const dots = live ? "…" : "";
    const v = (sel) => (sel.value ? sel.options[sel.selectedIndex].text : dots);
    const tv = (input) => input.value.trim() || dots;
    const L = [];
    L.push(W.greeting, "", W.intro, "");
    L.push(`${W.name} : ${tv(form.name)}`);
    L.push(`${W.phone} : ${tv(form.phone)}`);
    if (form.email.value.trim()) L.push(`${W.email} : ${form.email.value.trim()}`);
    L.push(`${W.situation} : ${v(form.situation)}`);
    L.push(`${W.service} : ${v(form.service)}`);
    L.push(`${W.country} : ${form.country.value ? v(form.country) : (live && form.country.required ? dots : "—")}`);
    L.push(`${W.goal} : ${tv(form.goal)}`);
    L.push(`${W.language} : ${v(form.docLang)}`);
    L.push(`${W.deadline} : ${v(form.deadline)}`);
    if (!$("#cond-pfe").hidden) {
      L.push("", `— ${W.pfeBlock} —`);
      L.push(`${W.pfeField} : ${tv(form.pfeField)}`);
      L.push(`${W.pfeSubject} : ${tv(form.pfeSubject)}`);
      L.push(`${W.pfeType} : ${v(form.pfeType)}`);
      if (form.pfeSlides.value) L.push(`${W.pfeSlides} : ${form.pfeSlides.value}`);
      if (form.pfeDate.value) L.push(`${W.pfeDate} : ${form.pfeDate.value.split("-").reverse().join("/")}`);
    }
    if (!$("#cond-de").hidden) {
      const docs = $$('input[name="deDocs"]:checked').map((i) => o.deDocs[i.value]);
      L.push("", `— ${W.deBlock} —`);
      L.push(`${W.deType} : ${o.deType[deType()] || (live ? dots : "—")}`);
      if (form.deDomain.value.trim()) L.push(`${W.deDomain} : ${form.deDomain.value.trim()}`);
      L.push(`${W.deLevel} : ${v(form.deLevel)}`);
      L.push(`${W.deDocs} : ${docs.length ? docs.join(", ") : "—"}`);
    }
    L.push("", `${W.info} : ${form.info.value.trim() || "—"}`, "", W.closing);
    return L.join("\n");
  }
  // Aperçu WhatsApp en direct
  let liveRaf = 0;
  function updateLive() {
    const b = $("#wa-live"); if (!b || !form.service) return;
    cancelAnimationFrame(liveRaf);
    liveRaf = requestAnimationFrame(() => {
      b.textContent = buildMessage(true);
      const chat = b.parentNode; chat.scrollTop = chat.scrollHeight;
      b.classList.remove("typing"); void b.offsetWidth; b.classList.add("typing");
    });
  }
  form.addEventListener("input", updateLive);
  form.addEventListener("change", updateLive);
  form.addEventListener("click", (e) => { if (e.target.closest(".chip")) setTimeout(updateLive, 0); });

  function showResult(msg, open) {
    lastMessage = msg;
    const url = `${waBase()}?text=${encodeURIComponent(msg)}`;
    $("#wa-preview").textContent = msg;
    $("#wa-open").href = url;
    form.hidden = true;
    const r = $("#wa-result"); r.hidden = false;
    if (open) {
      r.focus({ preventScroll: true });
      $("#commande").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (CFG.autoOpenWhatsApp) { try { window.open(url, "_blank", "noopener"); } catch (e) { /* le bouton reste disponible */ } }
    }
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errs = validate();
    if (errs.length) {
      const first = $("#f-" + errs[0]) || $(`#e-${errs[0]}`)?.closest(".field")?.querySelector("button, input, select");
      if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }); }
      return;
    }
    showResult(buildMessage(), true);
  });
  $("#wa-edit").addEventListener("click", () => { $("#wa-result").hidden = true; form.hidden = false; lastMessage = ""; $("#f-name").focus(); });
  $("#wa-copy").addEventListener("click", async () => {
    const btn = $("#wa-copy span");
    try { await navigator.clipboard.writeText(lastMessage); btn.textContent = ui("copied"); }
    catch (err) {
      const r = document.createRange(); r.selectNodeContents($("#wa-preview"));
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = ui("copyManual");
    }
    setTimeout(() => { btn.textContent = ui("copy"); }, 2600);
  });

  function snapshotForm() {
    if (!form.service) return null;
    const s = {};
    ["situation", "service", "country", "pfeType", "deLevel", "docLang", "deadline"].forEach((n) => { s[n] = form[n] ? form[n].value : ""; });
    s.deType = deType(); s.deDocs = $$('input[name="deDocs"]:checked').map((i) => i.value);
    return s;
  }
  function restoreForm(s) {
    if (!s) return;
    Object.entries(s).forEach(([n, v]) => { if (form[n] && typeof v === "string" && n !== "deType") form[n].value = v; });
    if (s.deType) { const c = $(`#de-type-group .chip[data-value="${s.deType}"]`); if (c) c.setAttribute("aria-checked", "true"); }
    s.deDocs.forEach((v) => { const i = $(`input[name="deDocs"][value="${v}"]`); if (i) { i.checked = true; i.closest(".chip").classList.add("on"); } });
    updateConditional(); updatePrefillNote();
  }

  /* -------------------------------------------------------------- Questionnaire */
  const quiz = { i: 0, a: [], done: false };
  const QUIZ_SERVICE = ["lebenslauf", "lebenslauf", "anschreiben", "dossier", "dossier", "email", "dossier"];
  function passStub() {
    const Q = data("quiz");
    const dots = Q.questions.map((_, i) => `<i class="${quiz.a[i] || ""}${!quiz.done && i === quiz.i ? " cur" : ""}"></i>`).join("");
    let status = "";
    if (quiz.done) {
      const yes = quiz.a.filter((x) => x === "yes").length, k = yes === Q.questions.length ? "High" : yes >= 4 ? "Mid" : "Low";
      status = `<div><span class="ps-k">${esc(ui("passStatus"))}</span><span class="status-pill ${k.toLowerCase()}">${esc(ui("status" + k))}</span></div>`;
    }
    return `<aside class="pass-stub">
      <div><span class="ps-k">${esc(ui("passDest"))}</span><span class="ps-v" dir="ltr"><span class="flag-inline">${flag("de")}</span>DEUTSCHLAND</span></div>
      <div><span class="ps-k">${esc(ui("passFile"))}</span><span class="ps-v">Bewerbung</span></div>
      <div><span class="ps-k">${esc(ui("passCheck"))} · ${quiz.a.filter(Boolean).length}/${Q.questions.length}</span><div class="ps-dots" dir="ltr">${dots}</div></div>
      ${status}<div class="barcode" aria-hidden="true"></div></aside>`;
  }
  const passBand = (right) => `<div class="pass-band"><span>MON CAP · <b>BEWERBUNG READY?</b></span><span>${right}</span></div>`;
  function renderQuiz() {
    const Q = data("quiz"), box = $("#quiz");
    if (quiz.done) return renderQuizResult();
    const q = Q.questions[quiz.i], cur = quiz.a[quiz.i];
    const pct = Math.round((quiz.i / Q.questions.length) * 100);
    box.innerHTML = `<div class="pass-main">${passBand(`${esc(ui("question"))} ${quiz.i + 1} / ${Q.questions.length}`)}
      <div class="q-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(ui("progress"))}"><span style="width:${Math.max(pct, 3)}%"></span></div>
      <div class="q-body"><h3 id="q-title">${esc(q.q)}</h3>${q.hint ? `<p class="q-hint">${esc(q.hint)}</p>` : ""}
        <div class="q-opts" role="radiogroup" aria-labelledby="q-title">
          ${["yes", "no", "check"].map((k) => `<button type="button" class="q-opt" role="radio" aria-checked="${cur === k}" data-ans="${k}"><span class="dot"></span>${esc(Q.answers[k])}</button>`).join("")}
        </div></div>
      <div class="q-nav">
        <button type="button" class="btn btn-ghost" data-q="prev" ${quiz.i === 0 ? "disabled" : ""}><span class="flip">${icon("arrow")}</span><span>${esc(ui("prev"))}</span></button>
        <button type="button" class="btn btn-navy" data-q="next" ${cur ? "" : "disabled"}><span>${esc(quiz.i === Q.questions.length - 1 ? ui("seeResult") : ui("next"))}</span>${icon("arrow")}</button>
      </div></div>${passStub()}`;
  }
  function renderQuizResult() {
    const Q = data("quiz"), box = $("#quiz");
    const yes = quiz.a.filter((x) => x === "yes").length, total = Q.questions.length;
    const lvl = yes === total ? Q.levels.high : yes >= 4 ? Q.levels.mid : Q.levels.low;
    const missing = Q.questions.map((q, i) => ({ q, i, a: quiz.a[i] })).filter((x) => x.a !== "yes");
    const recoKeys = [...new Set(missing.map((m) => QUIZ_SERVICE[m.i]))];
    box.innerHTML = `<div class="pass-main">${passBand(`${yes} / ${total}`)}<div class="q-result q-body">
      <div class="q-score"><div class="q-ring" style="--p:${Math.round(yes / total * 100)}"><span>${yes}/${total}</span></div><h3>${esc(lvl.t)}</h3></div>
      <p>${esc(lvl.d)}</p>
      ${missing.length ? `<p class="q-sub">${esc(ui("toPrepare"))}</p><ul class="q-missing">${missing.map((m) => `<li><span class="tag ${m.a === "no" ? "tag-no" : "tag-check"}">${esc(Q.answers[m.a])}</span><span>${esc(m.q.todo)}</span></li>`).join("")}</ul>` : ""}
      <p class="q-sub">${esc(missing.length ? ui("recommended") : ui("recommendedAll"))}</p>
      <div class="q-recos">${(recoKeys.length ? recoKeys : ["review"]).map((k) => `<span>${esc(Q.services[k])}</span>`).join("")}</div>
      <div class="btn-row"><a class="btn btn-navy" href="#commande" data-order="dossier:de"><span>${esc(ui("prepareBewerbung"))}</span>${icon("arrow")}</a>
      <button type="button" class="btn btn-ghost" data-q="restart">${esc(ui("restart"))}</button></div></div></div>${passStub()}`;
  }
  $("#quiz").addEventListener("click", (e) => {
    const Q = data("quiz");
    const opt = e.target.closest("[data-ans]");
    if (opt) {
      quiz.a[quiz.i] = opt.dataset.ans;
      $$(".q-opt", $("#quiz")).forEach((b) => b.setAttribute("aria-checked", String(b === opt)));
      const dot = $$(".ps-dots i", $("#quiz"))[quiz.i]; if (dot) dot.className = opt.dataset.ans + " cur";
      const nx = $('[data-q="next"]'); nx.disabled = false;
      return;
    }
    const nav = e.target.closest("[data-q]"); if (!nav) return;
    const act = nav.dataset.q;
    if (act === "prev" && quiz.i > 0) quiz.i--;
    else if (act === "next" && quiz.a[quiz.i]) { if (quiz.i < Q.questions.length - 1) quiz.i++; else quiz.done = true; }
    else if (act === "restart") { quiz.i = 0; quiz.a = []; quiz.done = false; }
    renderQuiz(); renderIcons($("#quiz"));
    const focusEl = $(".q-opt[aria-checked='true']", $("#quiz")) || $(".q-opt", $("#quiz")) || $("#quiz h3");
    if (focusEl) { if (focusEl.tagName === "H3") focusEl.setAttribute("tabindex", "-1"); focusEl.focus({ preventScroll: true }); }
  });
  $("#quiz").addEventListener("keydown", (e) => {
    const opts = $$(".q-opt", $("#quiz")); if (!opts.length || !opts.includes(document.activeElement)) return;
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const i = opts.indexOf(document.activeElement);
    const n = opts[(i + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + opts.length) % opts.length];
    n.focus(); n.click();
  });

  /* ----------------------------------------------------- Avant / après & galerie */
  const ba = $("#ba"), range = $("#ba-range");
  const setPos = (v) => { ba.style.setProperty("--pos", v + "%"); range.setAttribute("aria-valuetext", `${Math.round(v)}%`); };
  range.addEventListener("input", () => setPos(range.value));
  setPos(range.value);

  // Deck de diapositives (MON CAP Academic)
  const deck = $("#deck"), slides = $$(".slide", deck);
  let front = 0, deckTimer = 0, deckHover = false, deckSeen = false;
  function layoutDeck() {
    slides.forEach((sl, i) => { const k = (i - front + slides.length) % slides.length; sl.style.setProperty("--k", k); sl.dataset.k = k; });
    $("#deck-count").textContent = `${front + 1} / ${slides.length}`;
  }
  const deckGo = (d) => { front = (front + d + slides.length) % slides.length; layoutDeck(); };
  $$("[data-deck]").forEach((b) => b.addEventListener("click", () => { deckGo(Number(b.dataset.deck)); restartDeck(); }));
  slides.forEach((sl, i) => sl.addEventListener("click", () => { if (i !== front) { front = i; layoutDeck(); restartDeck(); } }));
  deck.addEventListener("pointerenter", () => { deckHover = true; });
  deck.addEventListener("pointerleave", () => { deckHover = false; });
  function restartDeck() {
    clearInterval(deckTimer);
    if (reduceMotion) return;
    deckTimer = setInterval(() => { if (deckSeen && !deckHover && !document.hidden) deckGo(1); }, 3800);
  }
  if ("IntersectionObserver" in window) new IntersectionObserver((en) => { deckSeen = en[0].isIntersecting; }).observe(deck);
  layoutDeck(); restartDeck();

  // Effet « projecteur » et boutons magnétiques
  document.addEventListener("pointermove", (e) => {
    const sp = e.target.closest && e.target.closest(".spot");
    if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty("--mx", (e.clientX - r.left) + "px"); sp.style.setProperty("--my", (e.clientY - r.top) + "px"); }
  }, { passive: true });
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      const m = e.target.closest && e.target.closest(".magnetic");
      $$(".magnetic.pull").forEach((x) => { if (x !== m) { x.classList.remove("pull"); x.style.transform = ""; } });
      if (!m) return;
      const r = m.getBoundingClientRect();
      m.classList.add("pull");
      m.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 10}px, ${((e.clientY - r.top) / r.height - .5) * 8}px)`;
    }, { passive: true });
  }

  /* --------------------------------------------------------- Apparition au scroll */
  function initReveal() {
    const els = [...$$(".reveal"), ...$$(".split").filter((e) => !e.closest(".reveal") && !e.closest(".hero"))];
    const done = (el) => { el.classList.add("in"); $$(".split", el).forEach((x) => x.classList.add("in")); if (el.id === "board") setTimeout(playFlaps, 250); };
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach(done); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { done(en.target); io.unobserve(en.target); } });
    }, { threshold: .14, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => io.observe(e));
  }
  function initHero() {
    const hero = $("#accueil");
    requestAnimationFrame(() => { hero.classList.add("ready"); $$(".split", hero).forEach((x) => x.classList.add("in")); });
    try { sessionStorage.setItem("moncap_intro", "1"); } catch (e) { /* stockage indisponible */ }
    setTimeout(() => { const i = $("#intro"); if (i) i.remove(); }, 2200);
  }

  /* -------------------------------------------------------------- Démarrage */
  renderInstrument(); renderTicker(); renderIcons(); applyConfig();
  const saved = store.get("moncap_lang");
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  setLang(LANGS.includes(urlLang) ? urlLang : (LANGS.includes(saved) ? saved : (CFG.defaultLang || "fr")), !!urlLang);
  initReveal(); initHero(); initCompass(); onScroll();
})();
