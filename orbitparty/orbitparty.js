{
  const D = window.ORBIT_PARTY || {};
  const L = window.ORBIT_PARTY_LOCALE;
  const IMG = "../assets/games/orbitparty/";
  const INK = "#221756";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LANG_KEY = "orbitparty-language";
  let lang = "ko";
  try { if (localStorage.getItem(LANG_KEY) === "en") lang = "en"; } catch (e) {}
  const localized = (copy) => copy[lang];
  const message = (key, values = {}) => localized(L.messages[key]).replace(/\{(\w+)\}/g, (_, name) => values[name]);
  const staticCopy = [...document.querySelectorAll("[data-l10n]")].map((element) => {
    const attr = element.dataset.l10nAttr;
    const ko = attr ? element.getAttribute(attr) : element.textContent;
    return { element, attr, copy: { ko, en: L.pageEnglish[element.dataset.l10n] } };
  });
  const rng = (seed) => {
    let s = (Math.imul(seed, 2654435761) >>> 0) % 2147483647 || 1;
    const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
    next(); next(); next(); // 작은 seed 끼리 첫 값이 비슷해지는 것 방지
    return next;
  };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (a) => "#" + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mixHex = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };

  const srcset = (name) => [640, 1280, 1920].map((w) => `${IMG}${name}-${w}.webp ${w}w`).join(", ");
  const pic = (name, alt, sizes) =>
    `<img src="${IMG}${name}-1280.webp" srcset="${srcset(name)}" sizes="${sizes}" alt="${esc(alt)}" width="1920" height="1080" loading="lazy" decoding="async">`;

  const stars = (W, H, n, seed, op = 0.8) => {
    const r = rng(seed);
    let s = "";
    for (let i = 0; i < n; i++) s += `<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * H).toFixed(1)}" r="${(0.6 + r() * 1.4).toFixed(2)}" fill="#fff" opacity="${(0.25 + r() * op * 0.7).toFixed(2)}"/>`;
    return s;
  };
  const sky = (id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A2C8F"/><stop offset="1" stop-color="#1B1442"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/>`;

  /* ── Loop (한 판의 흐름) ───────────────── */
  const loopArt = {
    collect: () => {
      const gems = [["#9E8066", 52, 70], ["#FF611A", 92, 44], ["#8CE0FF", 150, 78], ["#8CFF9E", 188, 40], ["#CCD6E6", 120, 96]];
      return `<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars(240, 120, 26, 11)}
        <ellipse cx="120" cy="128" rx="150" ry="34" fill="#E9E4FA"/>${gems.map(([c, x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 -12 L10 0 L0 12 L-10 0Z" fill="${c}" stroke="${INK}" stroke-width="2.5"/><path d="M0 -12 L4 0 L0 12" fill="#fff" opacity=".35"/></g>`).join("")}
        <path d="M206 22 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFD25E"/></svg>`;
    },
    grow: () => `<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars(240, 120, 22, 23)}
        ${[[46, 74, 12], [104, 68, 20], [178, 60, 32]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${["#C9B6FF", "#FFB46B", "#FF8A5B"][i]}" stroke="${INK}" stroke-width="3"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.28}" fill="#fff" opacity=".45"/>`).join("")}
        <path d="M64 74 h18 M128 68 h16" stroke="#FFD25E" stroke-width="4" stroke-linecap="round"/><path d="M78 68 l6 6 -6 6 M140 62 l6 6 -6 6" fill="none" stroke="#FFD25E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    throw: () => `<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars(240, 120, 22, 37)}
        <path d="M30 100 Q 110 -6 196 70" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
        <circle cx="70" cy="48" r="20" fill="#FF8A5B" stroke="${INK}" stroke-width="3"/><circle cx="63" cy="41" r="6" fill="#fff" opacity=".45"/>
        <g transform="translate(196 72)" fill="none" stroke="#FFD25E" stroke-width="3"><circle r="14"/><path d="M0 -22 v10 M0 12 v10 M-22 0 h10 M12 0 h10"/></g></svg>`,
    survive: () => `<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stars(240, 120, 22, 41)}
        <ellipse cx="96" cy="100" rx="96" ry="24" fill="#A79BD6"/><ellipse cx="96" cy="92" rx="96" ry="24" fill="#E9E4FA"/>
        <path d="M150 74 l8 -18 4 14 14 -10 -4 16 18 2 -16 8 10 12 -16 -4 -2 16 -8 -14 -10 10 2 -16 -16 2 12 -10z" fill="#FF7E6B" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="206" cy="34" r="10" fill="#FFF1C9" stroke="${INK}" stroke-width="2.5"/><path d="M186 46 l-14 8 M190 54 l-16 4" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`
  };
  const renderLoop = () => $("op-loop").innerHTML = (D.flow || []).map((s, i) => `
    <li class="loop__step">
      <div class="loop__art">${loopArt[s.icon] ? loopArt[s.icon]() : ""}</div>
      <span class="loop__no">STEP ${i + 1}</span>
      <strong class="loop__title">${esc(localized(s.title))}</strong>
      <span class="loop__text">${esc(localized(s.text))}</span>
    </li>`).join("");

  /* ── Features ──────────────────────────── */
  const featColor = { grow: "#FFD25E", mix: "#7FD8F5", blast: "#FF8FAB", mind: "#8EEFA2" };
  const renderFeatures = () => $("op-features").innerHTML = (D.features || []).map((f) => `
    <article class="feature" style="--c:${featColor[f.key] || "#FFD25E"}">
      <figure class="feature__media">${pic(f.image, localized(f.alt), "(min-width: 900px) 58vw, 100vw")}
        <span class="feature__tag">${esc(localized(f.title))}</span></figure>
      <div>
        <h3 class="feature__title">${esc(localized(f.caption))}</h3>
        <p class="feature__text">${esc(localized(f.text))}</p>
      </div>
    </article>`).join("");

  /* ── Planet Lab ────────────────────────── */
  const M = D.matters || [];
  const traits = Object.fromEntries(M.flatMap((m) => m.traits.map((t) => [t.id, { name: t.name, color: m.color }])));
  const start = () => ({ counts: { rock: 2, fire: 2, ice: 4, gas: 1, metal: 1 }, gauge: { rock: 2, fire: 2, ice: 1, gas: 1, metal: 1 }, traits: { chill: 1 } });
  let lab = start();

  const planetSVG = () => {
    const total = M.reduce((a, m) => a + (lab.counts[m.id] || 0), 0);
    const r = total ? 70 + Math.min(total, 28) * 2 : 50;
    let base = "#8C86B8";
    if (total) {
      // 가장 많이 모은 물질 색이 행성의 바탕색, 나머지는 무늬로
      const top = M.reduce((a, m) => ((lab.counts[m.id] || 0) > (lab.counts[a.id] || 0) ? m : a), M[0]);
      base = mixHex(top.color, "#C9B6FF", 0.15);
    }
    const cx = 200, cy = 206, th = (-16 * Math.PI) / 180;
    const rx = r * 1.5, ry = r * 0.34;
    const L = [cx - rx * Math.cos(th), cy - rx * Math.sin(th)], R = [cx + rx * Math.cos(th), cy + rx * Math.sin(th)];
    const arc = (a, b) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${rx.toFixed(1)} ${ry.toFixed(1)} -16 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    let blobs = "";
    M.forEach((m, i) => {
      const n = Math.min((lab.counts[m.id] || 0) * 2, 16);
      for (let j = 0; j < n; j++) {
        const q = rng((i + 1) * 977 + j * 131 + 7);
        const a = q() * Math.PI * 2, d = Math.sqrt(q()) * r * 0.9;
        const brx = r * (0.18 + q() * 0.2), bry = brx * (0.45 + q() * 0.4);
        blobs += `<ellipse cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" rx="${brx.toFixed(1)}" ry="${bry.toFixed(1)}" transform="rotate(${Math.round(q() * 180)} ${(cx + Math.cos(a) * d).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)})" fill="${m.color}" stroke="${mixHex(m.color, "#1B1442", 0.35)}" stroke-width="2" opacity=".92"/>`;
      }
    });
    const moons = Math.min(lab.traits.satellite || 0, 3);
    let moonSvg = "";
    for (let k = 0; k < moons; k++) {
      const t = Math.PI * (0.18 + k * 0.32); // 앞쪽(아래) 반원 위의 점
      const mx = cx + rx * Math.cos(t) * Math.cos(th) - ry * Math.sin(t) * Math.sin(th);
      const my = cy + rx * Math.cos(t) * Math.sin(th) + ry * Math.sin(t) * Math.cos(th);
      moonSvg += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(r * 0.13).toFixed(1)}" fill="#D9CDB8" stroke="${INK}" stroke-width="3"/>`;
    }
    const glow = total ? mixHex(base, "#ffffff", 0.35) : "#B9B4D9";
    return `
      <defs>
        <radialGradient id="pg" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${mixHex(base, "#ffffff", 0.55)}"/><stop offset=".6" stop-color="${base}"/><stop offset="1" stop-color="${mixHex(base, "#1B1442", 0.55)}"/></radialGradient>
        <radialGradient id="pglow"><stop offset="0" stop-color="${glow}" stop-opacity=".45"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
        <clipPath id="pclip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
      </defs>
      ${stars(400, 400, 46, 5, 1)}
      <g class="grow">
        <circle cx="${cx}" cy="${cy}" r="${(r * 1.7).toFixed(1)}" fill="url(#pglow)"/>
        <path d="${arc(L, R)}" fill="none" stroke="#C9B6FF" stroke-width="${(r * 0.09).toFixed(1)}" stroke-linecap="round" opacity=".85"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pg)"/>
        <g clip-path="url(#pclip)">${blobs}<circle cx="${cx + r * 0.25}" cy="${cy + r * 0.3}" r="${r}" fill="#1B1442" opacity=".22"/></g>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="${cx - r * 0.4}" cy="${cy - r * 0.45}" rx="${r * 0.2}" ry="${r * 0.11}" transform="rotate(-35 ${cx - r * 0.4} ${cy - r * 0.45})" fill="#fff" opacity=".5"/>
        <path d="${arc(R, L)}" fill="none" stroke="#C9B6FF" stroke-width="${(r * 0.09).toFixed(1)}" stroke-linecap="round"/>
        ${moonSvg}
      </g>`;
  };

  const renderLabText = () => {
    const total = M.reduce((a, m) => a + (lab.counts[m.id] || 0), 0);
    $("lab-count").textContent = total ? message("matterCollected", { count: total }) : message("emptyPlanet");
    $("lab-buttons").innerHTML = M.map((m) => `
      <button type="button" class="matter-btn" data-m="${m.id}" style="--m:${m.color}" aria-label="${esc(message("collectMatter", { name: localized(m.name) }))}">
        <span class="matter-btn__gem" aria-hidden="true"></span>${esc(localized(m.name))}
        <span class="matter-btn__gauge" aria-hidden="true">${[0, 1, 2].map((k) => `<i class="${k < (lab.gauge[m.id] || 0) ? "on" : ""}"></i>`).join("")}</span>
      </button>`).join("");
    $("lab-mix").innerHTML = M.map((m) => {
      const p = total ? Math.round(((lab.counts[m.id] || 0) / total) * 100) : 0;
      return `<div class="mix-row" style="--m:${m.color}"><span>${esc(localized(m.name))}</span><span class="mix-row__bar"><i style="width:${p}%"></i></span><span class="mix-row__pct">${p}%</span></div>`;
    }).join("");
    const active = Object.entries(lab.traits);
    $("lab-traits").innerHTML = active.length
      ? active.map(([id, count]) => `<li style="--m:${traits[id].color}">${esc(localized(traits[id].name))}${count > 1 ? `<b>×${count}</b>` : ""}</li>`).join("")
      : `<li class="empty">${esc(message("noTraits"))}</li>`;
  };
  const renderLab = (anim) => {
    const svg = $("lab-planet");
    svg.innerHTML = planetSVG();
    if (anim) { svg.classList.remove(anim); void svg.getBoundingClientRect(); svg.classList.add(anim); }
    renderLabText();
  };
  const pop = (text, color) => {
    const p = document.createElement("span");
    p.className = "lab__pop";
    p.style.setProperty("--c", color);
    p.textContent = text;
    $("lab-pops").appendChild(p);
    setTimeout(() => p.remove(), 1700);
  };
  $("lab-buttons").addEventListener("click", (e) => {
    const b = e.target.closest(".matter-btn");
    if (!b) return;
    const m = M.find((x) => x.id === b.dataset.m);
    lab.counts[m.id] = (lab.counts[m.id] || 0) + 1;
    lab.gauge[m.id] = (lab.gauge[m.id] || 0) + 1;
    if (lab.gauge[m.id] >= 3) {
      lab.gauge[m.id] = 0;
      const t = m.traits[Math.floor(Math.random() * m.traits.length)];
      lab.traits[t.id] = (lab.traits[t.id] || 0) + 1;
      pop(localized(t.name), m.color);
    }
    renderLab("is-bump");
    const again = $("lab-buttons").querySelector(`[data-m="${m.id}"]`);
    if (again) again.focus();
  });
  $("lab-throw").addEventListener("click", () => {
    const total = M.reduce((a, m) => a + (lab.counts[m.id] || 0), 0);
    if (!total) { pop(message("collectFirst"), "#C9B6FF"); return; }
    const svg = $("lab-planet");
    svg.classList.remove("is-bump");
    svg.classList.add("is-throw");
    pop(message("throwPop"), "#FF7E6B");
    setTimeout(() => {
      lab = { counts: {}, gauge: {}, traits: {} };
      svg.classList.remove("is-throw");
      renderLab();
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 720);
  });
  $("lab-reset").addEventListener("click", () => { lab = start(); renderLab(); });
  $("lab-planet").innerHTML = planetSVG();
  const renderMatters = () => $("op-matters").innerHTML = M.map((m) => `
    <article class="matter" style="--m:${m.color}">
      <div class="matter__head"><span class="matter-btn__gem" aria-hidden="true"></span><h4 class="matter__name">${esc(localized(m.name))}</h4></div>
      <ul>${m.traits.map((t) => `<li><strong>${esc(localized(t.name))}</strong><span>${esc(localized(t.text))}</span></li>`).join("")}</ul>
    </article>`).join("");

  /* ── Kings ─────────────────────────────── */
  const silhouette = (c) => `<svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M34 34 l8 -20 10 14 8 -18 8 18 10 -14 8 20z" fill="${mixHex(c, "#1B1442", 0.55)}"/>
      <circle cx="60" cy="62" r="32" fill="${mixHex(c, "#1B1442", 0.55)}"/>
      <rect x="40" y="88" width="40" height="30" rx="14" fill="${mixHex(c, "#1B1442", 0.55)}"/>
      <text x="60" y="76" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="40" fill="#fff" opacity=".9">?</text></svg>`;
  const renderKings = () => $("op-kings").innerHTML = (D.characters || []).map((c) => `
    <article class="king" style="--k:${c.accent}">
      <div class="king__art">${c.image ? `<img src="${esc(c.image)}" alt="${esc(localized(c.alt || c.name))}" width="156" height="156" loading="lazy">` : `${silhouette(c.accent)}<span class="king__lock">${esc(message("portraitPending"))}</span>`}</div>
      <div class="king__body">
        <h3 class="king__name">${esc(localized(c.name))}${lang === "ko" ? `<span lang="en">${esc(c.name.en)}</span>` : ""}</h3>
        <p class="king__desc">${esc(localized(c.desc))}</p>
      </div>
    </article>`).join("");

  /* ── Modes ─────────────────────────────── */
  const S = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const icons = {
    ffa: `<path d="M10 46 L14 18 L24 30 L32 12 L40 30 L50 18 L54 46 Z" fill="#fff" ${S}/><circle cx="32" cy="36" r="4" fill="#FF7E6B"/><path d="M10 52 h44" ${S} fill="none"/>`,
    team: `<circle cx="24" cy="32" r="16" fill="#FF6B7E" ${S}/><circle cx="40" cy="32" r="16" fill="#5B8CFF" ${S} fill-opacity=".9"/>`,
    duel: `<circle cx="16" cy="38" r="11" fill="#fff" ${S}/><circle cx="48" cy="26" r="11" fill="#FF8A5B" ${S}/><path d="M34 14 l-6 14 h8 l-6 14" fill="none" ${S}/>`,
    respawn: `<path d="M48 22 A18 18 0 1 0 50 40" fill="none" ${S} stroke-width="5"/><path d="M40 14 L50 22 L40 30" fill="none" ${S} stroke-width="5"/>`,
    bot: `<rect x="12" y="20" width="40" height="30" rx="10" fill="#fff" ${S}/><circle cx="25" cy="35" r="4" fill="${INK}"/><circle cx="39" cy="35" r="4" fill="${INK}"/><path d="M32 20 v-8" ${S}/><circle cx="32" cy="10" r="3" fill="#FF7E6B"/>`,
    volley: `<path d="M6 52 h52 M32 52 V22 M14 22 h36" fill="none" ${S}/><path d="M14 28 h36 M14 34 h36 M14 40 h36" stroke="${INK}" stroke-width="1.6" opacity=".6"/><circle cx="46" cy="12" r="9" fill="#FFB46B" ${S}/>`
  };
  const modeColor = { ffa: "#FFD25E", team: "#FF8FAB", duel: "#7FD8F5", respawn: "#8EEFA2", bot: "#C9B6FF", volley: "#8EEFA2" };
  const modeCard = (m) => `
    <article class="mode" style="--c:${modeColor[m.icon]}">
      <svg viewBox="0 0 64 64" aria-hidden="true">${icons[m.icon] || ""}</svg>
      ${lang === "ko" ? `<span class="mode__en" lang="en">${esc(m.name.en)}</span>` : ""}
      <h3 class="mode__name">${esc(localized(m.name))}</h3>
      <p class="mode__text">${esc(localized(m.text))}</p>
    </article>`;
  const renderModes = () => {
    $("op-modes").innerHTML = (D.modes || []).map(modeCard).join("");
    if (D.extraMode) $("op-extra").innerHTML = modeCard(D.extraMode);
    $("op-rules").innerHTML = (D.rules || []).map((r) => `
      <li class="rule"><span class="rule__on" aria-hidden="true"></span><h4 class="rule__name">${esc(localized(r.name))}</h4><p class="rule__text">${esc(localized(r.text))}</p></li>`).join("");
  };

  /* ── Arenas ────────────────────────────── */
  const disc = (cx, cy, rx, ry, top, side, h = 14) =>
    `<ellipse cx="${cx}" cy="${cy + h}" rx="${rx}" ry="${ry}" fill="${side}"/><rect x="${cx - rx}" y="${cy}" width="${rx * 2}" height="${h}" fill="${side}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${top}"/>`;
  const crystal = (x, y, h, c) => `<path d="M${x} ${y} l5 -${h * 0.75} l-5 -${h * 0.25} l-5 ${h * 0.25}z" fill="${c}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`;
  const arenaArt = {
    little: (id) => `${sky(id)}${stars(320, 180, 40, 3)}${disc(160, 112, 128, 44, "#ECE7FB", "#A79BD6")}
      <ellipse cx="160" cy="112" rx="70" ry="22" fill="none" stroke="#C9C0EC" stroke-width="2"/>
      <ellipse cx="110" cy="104" rx="24" ry="9" fill="#BDEBD0"/><ellipse cx="206" cy="118" rx="28" ry="10" fill="#BDEBD0"/>
      ${crystal(78, 112, 34, "#9FF0D0")}${crystal(240, 104, 30, "#FFE9A8")}${crystal(160, 96, 26, "#9FF0D0")}`,
    frozen: (id) => `${sky(id)}${stars(320, 180, 40, 9)}<circle cx="262" cy="40" r="26" fill="#EAF6FF"/><circle cx="252" cy="34" r="6" fill="#C9E4F5"/>
      ${disc(160, 114, 130, 44, "#D3F2FF", "#7FB8D8")}
      <path d="M80 110 q30 -6 60 4 M150 124 q40 -10 80 0 M110 98 q20 -4 40 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
      ${crystal(96, 116, 26, "#BDEBFF")}${crystal(226, 110, 22, "#BDEBFF")}`,
    volcanic: (id) => `${sky(id)}${stars(320, 180, 34, 15)}${disc(160, 116, 96, 34, "#5B3A4A", "#2E1A26", 16)}
      <ellipse cx="136" cy="112" rx="22" ry="7" fill="#FF7A2F"/><ellipse cx="190" cy="122" rx="16" ry="5" fill="#FFB24A"/>
      <path d="M136 108 q-4 -40 6 -62 M190 118 q8 -26 2 -44" stroke="#FF7A2F" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>
      <circle cx="144" cy="40" r="6" fill="#FFB24A"/><circle cx="192" cy="68" r="4" fill="#FF7A2F"/><circle cx="126" cy="58" r="3.5" fill="#FFD25E"/>`,
    broken: (id) => `${sky(id)}${stars(320, 180, 40, 21)}${disc(92, 118, 56, 20, "#E4DEF8", "#9C90CF", 12)}${disc(214, 126, 62, 22, "#E4DEF8", "#9C90CF", 12)}${disc(160, 78, 44, 15, "#E4DEF8", "#9C90CF", 10)}${disc(262, 74, 30, 10, "#E4DEF8", "#9C90CF", 8)}
      <path d="M130 112 q14 -26 26 -24" stroke="#FFD25E" stroke-width="2.5" stroke-dasharray="2 6" fill="none" stroke-linecap="round"/>`,
    blackhole: (id) => `${sky(id)}${stars(320, 180, 40, 27)}${disc(160, 114, 130, 44, "#DCD3F5", "#9C90CF")}
      <ellipse cx="160" cy="112" rx="58" ry="19" fill="#FF8A5B" opacity=".55"/><ellipse cx="160" cy="112" rx="40" ry="13" fill="#9B5BFF" opacity=".75"/>
      <ellipse cx="160" cy="112" rx="22" ry="7.5" fill="#0B0820"/>
      <path d="M96 100 q40 -16 64 6 M222 124 q-40 14 -64 -8" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`
  };
  const renderArenas = () => $("op-arenas").innerHTML = (D.arenas || []).map((a, i) => `
    <article class="arena">
      <div class="arena__art">${a.image
        ? `<img src="${IMG}${a.image}-640.webp" srcset="${IMG}${a.image}-640.webp 640w, ${IMG}${a.image}-1280.webp 1280w" sizes="(min-width: 960px) 30vw, 90vw" alt="${esc(message("arenaScreenshot", { name: localized(a.name) }))}" loading="lazy" width="640" height="360">`
        : `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(message("arenaIllustration", { name: localized(a.name) }))}">${(arenaArt[a.theme] || arenaArt.little)("sky" + i)}</svg>`}
        ${a.note ? `<span class="arena__badge">${esc(localized(a.note))}</span>` : ""}</div>
      <div class="arena__body">
        ${lang === "ko" ? `<span class="arena__en" lang="en">${esc(a.name.en)}</span>` : ""}
        <h3 class="arena__name">${esc(localized(a.name))}</h3>
        <p class="arena__text">${esc(localized(a.text))}</p>
      </div>
    </article>`).join("");

  /* ── Controls ──────────────────────────── */
  const renderControls = () => $("op-controls").innerHTML = (D.controls || []).map((c) =>
    `<li><span class="keys__caps">${c.keys.map((k) => `<kbd>${esc(typeof k === "string" ? k : localized(k))}</kbd>`).join("")}</span><span class="keys__label">${esc(localized(c.label))}</span></li>`).join("");

  /* ── Gallery + lightbox ────────────────── */
  const G = D.gallery || [];
  const lb = $("op-lightbox");
  const lbImg = lb.querySelector(".lightbox__img");
  const lbCap = lb.querySelector(".lightbox__cap");
  let cur = 0, opener = null;
  const renderGallery = () => $("op-gallery").innerHTML = G.map((g, i) => `
    <li class="shot">
      <button type="button" class="shot__btn" data-i="${i}" aria-label="${esc(message("viewScreenshot", { index: i + 1, caption: localized(g.caption) }))}">${pic(g.image, localized(g.alt), "(min-width: 900px) 40vw, 85vw")}</button>
      <p class="shot__cap">${esc(localized(g.caption))}</p>
    </li>`).join("");
  const show = (i) => {
    cur = (i + G.length) % G.length;
    const g = G[cur];
    lbImg.src = `${IMG}${g.image}-1920.webp`;
    lbImg.srcset = `${IMG}${g.image}-1280.webp 1280w, ${IMG}${g.image}-1920.webp 1920w`;
    lbImg.sizes = "100vw";
    lbImg.alt = localized(g.alt);
    lbCap.textContent = `${cur + 1} / ${G.length} · ${localized(g.caption)}`;
  };
  const closeLb = () => { lb.hidden = true; document.body.classList.remove("op-lock"); $("op-gallery").querySelector(`[data-i="${opener}"]`)?.focus(); };
  $("op-gallery").addEventListener("click", (e) => {
    const b = e.target.closest(".shot__btn");
    if (!b) return;
    opener = +b.dataset.i; show(opener); lb.hidden = false;
    document.body.classList.add("op-lock");
    lb.querySelector(".lightbox__close").focus();
  });
  lb.querySelector(".lightbox__close").addEventListener("click", closeLb);
  lb.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(cur - 1));
  lb.querySelector(".lightbox__nav--next").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closeLb(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(cur - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); show(cur + 1); }
    else if (e.key === "Tab") {
      const f = lb.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* ── Trailer tabs ──────────────────────── */
  const tabs = [...document.querySelectorAll(".tab")];
  const selectTab = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on ? "true" : "false");
    t.tabIndex = on ? 0 : -1;
    const panel = $(t.getAttribute("aria-controls"));
    panel.hidden = !on;
    if (!on) { const v = panel.querySelector("video"); if (v) v.pause(); }
  });
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      const n = e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length] : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length] : null;
      if (n) { e.preventDefault(); selectTab(n); n.focus(); }
    });
  });

  /* ── Hero background loop ──────────────── */
  {
    const v = document.querySelector(".hero-op__video");
    const ok = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)").matches;
    if (v && ok && !(navigator.connection && navigator.connection.saveData)) {
      const s = document.createElement("source");
      s.src = v.dataset.mp4; s.type = "video/mp4";
      v.appendChild(s);
      v.addEventListener("playing", () => v.classList.add("is-playing"));
      v.load();
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  /* ── Floating wishlist CTA ─────────────
   * 히어로를 지나면 나타나고, 위시리스트 섹션이 화면에 들어온 뒤(그 아래 정보·푸터 포함)에는 숨김 */
  {
    const cta = $("float-cta");
    const hero = document.querySelector(".hero-op");
    const wish = $("wishlist");
    let ticking = false;
    const sync = () => {
      ticking = false;
      const on = hero.getBoundingClientRect().bottom < 0 && wish.getBoundingClientRect().top > window.innerHeight * 0.85;
      if (cta.classList.contains("is-on") === on) return;
      cta.classList.toggle("is-on", on);
      cta.setAttribute("aria-hidden", on ? "false" : "true");
      cta.tabIndex = on ? 0 : -1;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    sync();
  }

  /* ── Wishlist form ─────────────────────── */
  const setupWishlist = () => {
    const cfg = D.wishlist || {};
    const form = $("op-wish-form"), status = $("op-form-status"), email = $("op-email"), consent = $("op-consent");
    const submit = form.querySelector("button[type=submit]");
    const KEY = "orbitparty-wishlist";
    let currentStatus;
    const renderStatus = () => {
      if (!currentStatus) return;
      const { key, type, values } = currentStatus;
      status.textContent = message(key, values);
      status.className = "form__status" + (type ? " is-" + type : "");
    };
    const say = (key, type, values) => { currentStatus = { key, type, values }; renderStatus(); };
    const showEmailError = () => { say("invalidEmail", "error"); email.setAttribute("aria-invalid", "true"); email.focus(); };
    const showConsentError = () => { say("noConsent", "error"); consent.focus(); };
    try { const saved = localStorage.getItem(KEY); if (saved) say("alreadyRegistered", "ok", { email: saved }); } catch (e) {}
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (form.company && form.company.value) return;
      const value = email.value.trim();
      if (!value || !email.checkValidity()) { showEmailError(); return; }
      email.removeAttribute("aria-invalid");
      if (!consent.checked) { showConsentError(); return; }
      const done = (key) => { try { localStorage.setItem(KEY, value); } catch (err) {} say(key, "ok", { email: value }); form.reset(); };
      if (cfg.endpoint) {
        // Google Apps Script 웹 앱: form-urlencoded 본문(사전 요청 없는 단순 요청) → { ok, duplicate?, error? } JSON
        const body = new URLSearchParams({ email: value, consent: "yes", game: "orbitparty", lang, company: "" });
        submit.disabled = true; say("registering");
        fetch(cfg.endpoint, { method: "POST", body })
          .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then((res) => {
            if (res && res.ok) {
              done(res.duplicate ? "duplicate" : "registered");
            } else if (res && res.error === "invalid_email") {
              showEmailError();
            } else if (res && res.error === "no_consent") {
              showConsentError();
            } else {
              throw new Error("bad_response");
            }
          })
          .catch(() => say("registrationFailed", "error"))
          .then(() => { submit.disabled = false; });
      } else {
        const subject = message("emailSubject");
        const body = message("emailBody", { email: value });
        window.location.href = `mailto:${cfg.fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        say("sendEmail", "ok");
      }
    });
    return () => {
      if (cfg.privacy) {
        const fields = [["privacyItems", cfg.privacy.items], ["privacyPurpose", cfg.privacy.purpose],
          ["privacyRetention", cfg.privacy.retention], ["privacyStorage", cfg.privacy.storage]];
        $("op-privacy").innerHTML = fields.filter(([, value]) => value)
          .map(([key, value]) => `<dt>${esc(message(key))}</dt><dd>${esc(localized(value))}</dd>`).join("");
      }
      renderStatus();
    };
  };
  const renderWishlist = setupWishlist();

  const languageSwitch = $("op-language");
  const languageButtons = [...languageSwitch.querySelectorAll("[data-lang]")];
  const renderLocale = () => {
    document.documentElement.lang = lang;
    for (const { element, attr, copy } of staticCopy) {
      const value = localized(copy);
      if (attr) element.setAttribute(attr, value);
      else element.textContent = value;
    }
    for (const button of languageButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
    renderLoop();
    renderFeatures();
    renderLabText();
    $("lab-pops").replaceChildren();
    renderMatters();
    renderKings();
    renderModes();
    renderArenas();
    renderControls();
    renderGallery();
    if (!lb.hidden) show(cur);
    renderWishlist();
  };
  for (const button of languageButtons) {
    button.addEventListener("click", () => {
      if (lang === button.dataset.lang) return;
      lang = button.dataset.lang;
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
      renderLocale();
    });
  }
  renderLocale();
  languageSwitch.hidden = false;
}
