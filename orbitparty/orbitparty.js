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

  const fileName = (image) => (typeof image === "string" ? image : localized(image));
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
  const empty = () => ({ counts: {}, gauge: {}, traits: {} });
  const totalOf = (s) => M.reduce((a, m) => a + (s.counts[m.id] || 0), 0);
  const radiusOf = (s) => { const total = totalOf(s); return total ? 70 + Math.min(total, 28) * 2 : 50; };
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lab = start();

  // 행성 한 개(별 배경 없음). 연구소 화면과 투척 연출용 스프라이트가 같은 그림을 씁니다.
  const planetBody = (s, { moons = true } = {}) => {
    const total = totalOf(s);
    const r = radiusOf(s);
    let base = "#8C86B8";
    if (total) {
      // 가장 많이 모은 물질 색이 행성의 바탕색, 나머지는 무늬로
      const top = M.reduce((a, m) => ((s.counts[m.id] || 0) > (s.counts[a.id] || 0) ? m : a), M[0]);
      base = mixHex(top.color, "#C9B6FF", 0.15);
    }
    const cx = 200, cy = 206, th = (-16 * Math.PI) / 180;
    const rx = r * 1.5, ry = r * 0.34;
    const L = [cx - rx * Math.cos(th), cy - rx * Math.sin(th)], R = [cx + rx * Math.cos(th), cy + rx * Math.sin(th)];
    const arc = (a, b) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)} A${rx.toFixed(1)} ${ry.toFixed(1)} -16 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    let blobs = "";
    M.forEach((m, i) => {
      const n = Math.min((s.counts[m.id] || 0) * 2, 16);
      for (let j = 0; j < n; j++) {
        const q = rng((i + 1) * 977 + j * 131 + 7);
        const a = q() * Math.PI * 2, d = Math.sqrt(q()) * r * 0.9;
        const brx = r * (0.18 + q() * 0.2), bry = brx * (0.45 + q() * 0.4);
        blobs += `<ellipse cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" rx="${brx.toFixed(1)}" ry="${bry.toFixed(1)}" transform="rotate(${Math.round(q() * 180)} ${(cx + Math.cos(a) * d).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)})" fill="${m.color}" stroke="${mixHex(m.color, "#1B1442", 0.35)}" stroke-width="2" opacity=".92"/>`;
      }
    });
    let moonSvg = "";
    if (moons) {
      for (let k = 0; k < Math.min(s.traits.satellite || 0, 3); k++) {
        const t = Math.PI * (0.18 + k * 0.32); // 앞쪽(아래) 반원 위의 점
        const mx = cx + rx * Math.cos(t) * Math.cos(th) - ry * Math.sin(t) * Math.sin(th);
        const my = cy + rx * Math.cos(t) * Math.sin(th) + ry * Math.sin(t) * Math.cos(th);
        moonSvg += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(r * 0.13).toFixed(1)}" fill="#D9CDB8" stroke="${INK}" stroke-width="3"/>`;
      }
    }
    const glow = total ? mixHex(base, "#ffffff", 0.35) : "#B9B4D9";
    return `
      <defs>
        <radialGradient id="pg" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${mixHex(base, "#ffffff", 0.55)}"/><stop offset=".6" stop-color="${base}"/><stop offset="1" stop-color="${mixHex(base, "#1B1442", 0.55)}"/></radialGradient>
        <radialGradient id="pglow"><stop offset="0" stop-color="${glow}" stop-opacity=".45"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
        <clipPath id="pclip"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
      </defs>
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
  const planetSVG = () => `${stars(400, 400, 46, 5, 1)}${planetBody(lab)}`;

  const renderLabText = () => {
    const total = totalOf(lab);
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

  /* 투척 수치: 웹 데모용 단순 모델. 많이 모을수록 피해·넉백·폭발 범위가 커지고, 특성이 각각 보정합니다. */
  const RING_OUT_M = 14; // 라이벌이 서 있는 곳에서 경기장 끝까지의 거리
  const throwStats = (s) => {
    const c = (id) => s.counts[id] || 0, t = (id) => s.traits[id] || 0, total = totalOf(s);
    const sat = Math.min(t("satellite"), 3), frag = t("fragmentation") > 0;
    const hit = (8 + total * 1.6) * (1 + 0.2 * t("power")) * Math.pow(1.08, t("size"));
    const burn = t("burn") ? Math.round((2 + total * 0.12) * t("burn")) : 0;
    const knock = (4 + total * 0.45 + c("rock") * 0.2 + c("metal") * 0.3) * Math.pow(1.3, t("knockback"));
    const used = ["power", "size", "radius", "knockback", "burn", "freeze", "icePatch", "chill", "quickThrow", "satellite", "fragmentation"].filter((id) => t(id));
    return {
      total, used, sat, frag, burn, knock, ringOut: knock >= RING_OUT_M,
      hit: Math.round(hit), satHit: 6, fragHit: 3,
      damage: Math.round(hit) + sat * 6 + (frag ? 12 : 0) + burn * 3,
      blast: (1.5 + total * 0.06) * Math.pow(1.25, t("radius")) * Math.pow(1.08, t("size")),
      stun: 0.8 + t("freeze"), freeze: t("freeze") > 0, icePatch: t("icePatch") > 0, chill: t("chill") > 0,
      speed: Math.pow(0.8, t("quickThrow"))
    };
  };
  const rivalLab = () => {
    const r = rng(Date.now() % 100000 + 17), counts = {};
    for (let n = 8 + Math.floor(r() * 8); n > 0; n--) { const m = M[Math.floor(r() * M.length)]; counts[m.id] = (counts[m.id] || 0) + 1; }
    return { counts, gauge: {}, traits: {} };
  };
  // 행성 SVG를 이미지로 구워 캔버스에서 그립니다(연구소 화면의 행성과 같은 모습).
  const planetSprite = (s) => new Promise((resolve) => {
    const r = radiusOf(s), h = r * 1.75;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${200 - h} ${206 - h} ${2 * h} ${2 * h}" width="512" height="512">${planetBody(s, { moons: false })}</svg>`;
    const img = new Image();
    img.onload = () => resolve({ img, scale: h / r }); // 그릴 크기 = 반지름 × 2 × scale
    img.onerror = () => resolve(null);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });

  const fx = (() => {
    const canvas = $("lab-fx"), stage = canvas.parentElement, ctx = canvas.getContext("2d");
    const BG = Array.from({ length: 70 }, (_, i) => { const q = rng(i * 53 + 9); return [q(), q(), 0.5 + q() * 1.4, q() * 6.28]; });
    let W = 0, H = 0, S = null, raf = 0;
    const fit = () => {
      const b = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = b.width; H = b.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const R01 = Math.random, rnd = (a, b) => a + R01() * (b - a);
    const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
    const clamp01 = (k) => Math.max(0, Math.min(1, k));
    const lerp = (a, b, k) => a + (b - a) * k;
    const bez = (a, c, b, k) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * c + k * k * b;

    // 무대 배치: 캔버스 크기에서 매 프레임 계산 (크기가 바뀌어도 따라감)
    const layout = () => {
      const u = Math.min(W * 0.045, H * 0.05);
      const g = { u, cx: W * 0.5, gy: H * 0.8, rx: W * 0.44, ry: Math.max(14, H * 0.07), side: H * 0.045 };
      g.edge = g.cx + g.rx;
      g.px = W * 0.2; g.rvx = W * 0.72;
      g.pxPerM = (g.edge - g.rvx) / RING_OUT_M;
      g.head = g.gy - u * 3.75; // 머리 꼭대기
      return g;
    };

    /* ── 그리기 도구 ── */
    const circle = (x, y, r, fill, stroke, lw) => {
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, 6.2832);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
    };
    const ellipse = (x, y, rx, ry, fill, stroke, lw, rot = 0) => {
      ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, 6.2832);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
    };
    const label = (text, x, y, size, fill, alpha = 1, scale = 1) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(scale, scale);
      ctx.font = `${size}px "Lilita One", "Jua", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineJoin = "round"; ctx.lineWidth = size * 0.22; ctx.strokeStyle = INK; ctx.strokeText(text, 0, 0);
      ctx.fillStyle = fill; ctx.fillText(text, 0, 0); ctx.restore();
    };
    const crystal = (x, y, h, c) => {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + h * 0.2, y - h * 0.72); ctx.lineTo(x, y - h); ctx.lineTo(x - h * 0.2, y - h * 0.72); ctx.closePath();
      ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.lineTo(x + h * 0.2, y - h * 0.72); ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fill();
    };
    // 동글동글한 왕: (x, y) = 발밑
    const drawKing = (x, y, u, o) => {
      ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
      ctx.translate(x, y - u * 1.8); ctx.rotate(o.rot || 0); ctx.scale(o.flip ? -1 : 1, o.squash || 1); ctx.translate(0, u * 1.8);
      const lw = Math.max(1.5, u * 0.14);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      ellipse(-u * 0.42, -u * 0.16, u * 0.36, u * 0.22, "#F4F1FF", INK, lw);
      ellipse(u * 0.42, -u * 0.16, u * 0.36, u * 0.22, "#F4F1FF", INK, lw);
      const up = o.arms === "up", cheer = o.arms === "cheer";
      for (const sx of [-1, 1]) {
        const hx = sx * u * (up ? 0.62 : cheer ? 1.05 : 0.95), hy = -u * (up ? 3.95 : cheer ? 3.1 : 0.95);
        ctx.beginPath(); ctx.moveTo(sx * u * 0.45, -u * 1.25); ctx.lineTo(hx, hy);
        ctx.lineWidth = u * 0.5; ctx.strokeStyle = INK; ctx.stroke();
        ctx.lineWidth = u * 0.5 - lw * 1.6; ctx.strokeStyle = "#F4F1FF"; ctx.stroke();
        circle(hx, hy, u * 0.24, o.mitt, INK, lw);
      }
      ctx.beginPath(); ctx.roundRect(-u * 0.68, -u * 1.75, u * 1.36, u * 1.6, u * 0.55);
      ctx.fillStyle = "#F4F1FF"; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
      const hy = -u * 2.55;
      if (o.ears === "cat") {
        for (const sx of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(sx * u * 0.42, hy - u * 0.85); ctx.lineTo(sx * u * 0.95, hy - u * 1.45); ctx.lineTo(sx * u * 1.0, hy - u * 0.5); ctx.closePath();
          ctx.fillStyle = o.hood; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
        }
      } else {
        for (const sx of [-1, 1]) { circle(sx * u * 0.82, hy - u * 0.82, u * 0.36, o.hood, INK, lw); circle(sx * u * 0.82, hy - u * 0.82, u * 0.16, "#FFB8B0"); }
      }
      circle(0, hy, u * 1.12, o.hood, INK, lw);
      ellipse(0, hy + u * 0.14, u * 0.78, u * 0.68, "#FFE6D4");
      if (o.dizzy) {
        ctx.lineWidth = lw * 0.9; ctx.strokeStyle = INK;
        for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * u * 0.42, hy - u * 0.02); ctx.lineTo(sx * u * 0.2, hy + u * 0.2); ctx.moveTo(sx * u * 0.2, hy - u * 0.02); ctx.lineTo(sx * u * 0.42, hy + u * 0.2); ctx.stroke(); }
      } else {
        circle(-u * 0.3, hy + u * 0.08, u * 0.1, INK); circle(u * 0.3, hy + u * 0.08, u * 0.1, INK);
      }
      ellipse(-u * 0.52, hy + u * 0.34, u * 0.16, u * 0.09, "rgba(255,120,150,.55)");
      ellipse(u * 0.52, hy + u * 0.34, u * 0.16, u * 0.09, "rgba(255,120,150,.55)");
      ctx.beginPath(); ctx.arc(0, hy + u * 0.32, u * 0.14, 0.2, Math.PI - 0.2); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
      // 왕관
      ctx.beginPath();
      const cy = hy - u * 1.02, cw = u * 0.5;
      ctx.moveTo(-cw, cy); ctx.lineTo(-cw, cy - u * 0.42); ctx.lineTo(-cw * 0.5, cy - u * 0.2); ctx.lineTo(0, cy - u * 0.5); ctx.lineTo(cw * 0.5, cy - u * 0.2); ctx.lineTo(cw, cy - u * 0.42); ctx.lineTo(cw, cy); ctx.closePath();
      ctx.fillStyle = "#FFD25E"; ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    };
    const drawPlanet = (sprite, x, y, r, rot = 0, alpha = 1) => {
      if (!sprite || r <= 0) return;
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot);
      const d = r * 2 * sprite.scale;
      ctx.drawImage(sprite.img, -d / 2, -d / 2, d, d);
      ctx.restore();
    };

    /* ── 파티클 ── */
    const add = (p) => { S.parts.push(Object.assign({ age: 0, g: 0, drag: 0, grow: 0, rot: 0, vr: 0, alpha: 1 }, p)); };
    const burst = (x, y, B, colors, scale = 1) => {
      add({ kind: "core", x, y, vx: 0, vy: 0, size: B * 0.55, grow: 2.4, life: 0.42, color: "#FFB340" });
      for (let i = 0; i < 6 * scale; i++) add({ kind: "core", x: x + rnd(-0.35, 0.35) * B, y: y + rnd(-0.35, 0.35) * B, vx: rnd(-1, 1) * B, vy: rnd(-1, 0.3) * B, drag: 2, size: B * rnd(0.35, 0.55), grow: 1.4, life: rnd(0.45, 0.7), color: i % 2 ? "#FF7A2F" : "#FFD25E" });
      const n = Math.round(46 * scale);
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.2832), v = rnd(0.25, 1) * B * 3.2;
        add({ kind: "fire", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - B * 0.4, drag: 3.2, g: -B * 0.3, size: rnd(0.12, 0.32) * B, grow: -0.6, life: rnd(0.45, 0.9), color: colors[i % colors.length] });
      }
      for (let i = 0; i < 16 * scale; i++) {
        const a = rnd(0, 6.2832), v = rnd(0.1, 0.6) * B * 1.6;
        add({ kind: "smoke", x: x + rnd(-0.2, 0.2) * B, y: y + rnd(-0.2, 0.2) * B, vx: Math.cos(a) * v, vy: Math.sin(a) * v - B * 0.25, drag: 2, g: -B * 0.15, size: rnd(0.18, 0.34) * B, grow: 1.1, life: rnd(1, 1.7), color: "60,44,112" });
      }
      for (let i = 0; i < 26 * scale; i++) {
        const a = rnd(0, 6.2832), v = rnd(0.8, 1.6) * B * 3.4;
        add({ kind: "spark", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: 2.4, g: B * 2.2, size: rnd(1.5, 3), life: rnd(0.35, 0.7), color: i % 3 ? "#FFF3B8" : "#FFFFFF" });
      }
      S.rings.push({ x, y, r: B * 1.05, age: 0, life: 0.5, color: "#FFFFFF", w: B * 0.22 });
      S.rings.push({ x, y, r: B * 1.4, age: -0.06, life: 0.65, color: "#FFD25E", w: B * 0.12 });
    };
    const shatter = (x, y, R, colors, n, vx0, vy0) => {
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.2832), v = rnd(0.5, 1.4) * R * 4.2, sz = rnd(0.16, 0.34) * R, k = 3 + Math.floor(rnd(0, 3));
        const pts = Array.from({ length: k }, (_, j) => { const t = (j / k) * 6.2832 + rnd(-0.3, 0.3); return [Math.cos(t) * sz * rnd(0.6, 1), Math.sin(t) * sz * rnd(0.6, 1)]; });
        add({ kind: "shard", x: x + Math.cos(a) * R * 0.5, y: y + Math.sin(a) * R * 0.5, vx: Math.cos(a) * v + vx0, vy: Math.sin(a) * v - R * 2.2 + vy0, g: H * 2.4, drag: 0.4, rot: rnd(0, 6), vr: rnd(-12, 12), life: rnd(1.3, 2.1), pts, color: colors[i % colors.length], bounce: true });
      }
    };
    const matterColors = (s) => {
      const out = [];
      M.forEach((m) => { for (let k = 0; k < Math.min(s.counts[m.id] || 0, 6); k++) out.push(m.color); });
      return out.length ? out : ["#B9B4D9"];
    };

    /* ── 연출 진행 ── */
    const T_INTRO = 0.65, T_AIM = 0.45;
    const begin = (from, me, rival, mySprite, rivalSprite, stats, done) => {
      fit();
      const g = layout();
      S = {
        t: 0, freeze: 0, shake: 0, punch: 0, flash: 0, from, me, rival, mySprite, rivalSprite, stats, done,
        parts: [], rings: [], texts: [], frags: [], sats: [], ticks: [],
        R: g.u * (1.55 + Math.min(stats.total, 28) / 28 * 1.6),
        Rr: g.u * (1.35 + Math.min(totalOf(rival), 28) / 28 * 1.4),
        flight: (0.62 + Math.min(stats.total, 28) * 0.008) * stats.speed,
        phase: "intro", impactT: 0, spin: 0,
        foe: { x: g.rvx, y: g.gy, vx: 0, vy: 0, rot: 0, vr: 0, air: false, gone: false, hp: 100, shownHp: 100, stun: 0, iced: 0 },
        hop: 0, patch: null, scorch: null, resultShown: false
      };
      canvas.classList.add("is-on");
      cancelAnimationFrame(raf);
      let last = performance.now();
      const loop = (now) => {
        if (!S) return;
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        step(dt); draw();
        if (S && !S.idle) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    const heldPos = (g, R) => ({ x: g.px, y: g.head - R * 0.92 });
    const rivalPlanetPos = (g) => ({ x: S.foe.x, y: g.head - S.Rr * 0.92 + Math.sin(S.t * 3) * g.u * 0.12 });
    const launchPos = (g) => { const h = heldPos(g, S.R); return { x: h.x - g.u * 0.7, y: h.y + g.u * 0.25 }; };

    const impact = (g, at) => {
      const st = S.stats;
      S.phase = "boom"; S.impactT = S.t;
      S.freeze = 0.1; S.flash = 1; S.flashAt = at; S.shake = g.u * (0.5 + Math.min(st.total, 28) / 28 * 0.9); S.punch = 0.05;
      const B = Math.min(W * 0.36, g.u * (1.6 + st.blast * 0.55));
      const mine = matterColors(S.me), theirs = matterColors(S.rival);
      burst(at.x, at.y, B, ["#FFF6C9", "#FFD25E", "#FF9F45", "#FF611A", ...mine.slice(0, 3)]);
      shatter(at.x, at.y, S.R, [...mine, "#FFE9A8"], 18, -g.u * 2, 0);
      shatter(at.x, at.y, S.Rr, [...theirs, "#C9B6FF"], 12, g.u * 3, 0);
      S.scorch = { x: Math.min(g.edge - g.u, Math.max(g.cx - g.rx + g.u, at.x)), r: B * 0.8 };
      if (st.icePatch) S.patch = { x: S.scorch.x, r: B * 1.1, age: 0 };
      if (st.chill) for (let i = 0; i < 26; i++) add({ kind: "snow", x: at.x + rnd(-1, 1) * B, y: at.y + rnd(-1, 1) * B * 0.6, vx: rnd(-20, 20), vy: rnd(10, 40), size: rnd(2, 4.5), life: rnd(1.4, 2.4), rot: rnd(0, 6), vr: rnd(-2, 2) });
      if (st.frag) {
        for (let i = 0; i < 4; i++) {
          const a = -2.6 + i * 0.75 + rnd(-0.15, 0.15), v = g.u * rnd(9, 13);
          S.frags.push({ x: at.x, y: at.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, timer: 0.38 + i * 0.12, r: g.u * 0.45, color: mine[i % mine.length] });
        }
      }
      // 넉백: 짧게 떠올랐다가 떨어진 자리가 경기장 밖이면 링아웃
      const air = 0.55, d = st.ringOut ? g.edge - S.foe.x + g.u * 2.5 : st.knock * g.pxPerM;
      S.foe.vy = -H * 0.75; S.foe.vx = d / air; S.foe.vr = 7 + st.knock * 0.4; S.foe.air = true;
      S.foe.hp = Math.max(0, 100 - st.hit);
      S.texts.push({ text: `-${st.hit}`, x: S.foe.x, y: g.head - g.u * 1.2, size: g.u * 1.7, color: "#FFFFFF", age: 0, life: 1.3, follow: true });
      if (st.burn) for (let i = 0; i < 3; i++) S.ticks.push({ at: 0.55 + i * 0.42, amount: st.burn });
      S.hop = 0.0001;
    };
    const miniBoom = (x, y, u, color, amount, scale) => {
      burst(x, y, u * 1.6 * scale, ["#FFF6C9", "#FFD25E", "#FF9F45", color], 0.4 * scale);
      S.shake = Math.max(S.shake, u * 0.35); S.flash = Math.max(S.flash, 0.3); S.flashAt = { x, y };
      if (amount) S.texts.push({ text: `-${amount}`, x: S.foe.x + rnd(-0.5, 0.5) * u * 2, y: S.foe.y - u * 5, size: u * 1.05, color: "#FFE9A8", age: 0, life: 1, follow: true });
    };

    const step = (dt) => {
      const g = layout(), st = S.stats;
      if (S.freeze > 0) { S.freeze -= dt; return; }
      S.t += dt;
      S.shake *= Math.exp(-dt * 7); S.punch *= Math.exp(-dt * 6); S.flash = Math.max(0, S.flash - dt * 5);
      S.spin += dt * (S.phase === "fly" ? 9 : 0.6);
      if (S.phase === "intro" && S.t >= T_INTRO) { S.phase = "aim"; }
      if (S.phase === "aim" && S.t >= T_INTRO + T_AIM) {
        S.phase = "fly"; S.flyT = S.t;
        const lp = launchPos(g), rp = rivalPlanetPos(g);
        S.path = { a: lp, b: rp, c: { x: (lp.x + rp.x) / 2, y: Math.min(lp.y, rp.y) - H * 0.32 } };
        pop(message("throwPop"), "#FF7E6B");
        for (let k = 0; k < st.sat; k++) S.sats.push({ k, t: 0, done: false });
      }
      if (S.phase === "fly") {
        const k = clamp01((S.t - S.flyT) / S.flight), e = k * k * (1.6 - 0.6 * k);
        const target = rivalPlanetPos(g);
        S.path.b = target;
        const x = bez(S.path.a.x, S.path.c.x, S.path.b.x, e), y = bez(S.path.a.y, S.path.c.y, S.path.b.y, e);
        S.pos = { x, y };
        const cols = matterColors(S.me);
        for (let i = 0; i < 2; i++) add({ kind: "trail", x: x + rnd(-0.4, 0.4) * S.R, y: y + rnd(-0.4, 0.4) * S.R, vx: rnd(-20, 20), vy: rnd(-20, 20), size: S.R * rnd(0.22, 0.4), grow: -0.8, life: rnd(0.3, 0.55), color: cols[Math.floor(rnd(0, cols.length))] });
        S.sats.forEach((s) => {
          if (s.done) return;
          s.t = clamp01((S.t - S.flyT) / (S.flight * 0.7));
          if (s.t >= 1) { s.done = true; miniBoom(target.x - S.Rr * 0.6, target.y - S.Rr * 0.3 + s.k * g.u * 0.6, g.u, "#D9CDB8", st.satHit, 0.8); pop(message("satellitePop"), "#D9CDB8"); }
        });
        const dx = target.x - x, dy = target.y - y;
        if (Math.hypot(dx, dy) < (S.R + S.Rr) * 0.9 || k >= 1) impact(g, { x: x + dx * S.R / (S.R + S.Rr), y: y + dy * S.R / (S.R + S.Rr) });
      }
      // 파편화: 흩어진 조각이 하나씩 다시 터짐
      S.frags.forEach((f) => {
        if (f.dead) return;
        f.vy += H * 1.6 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.timer -= dt;
        add({ kind: "trail", x: f.x, y: f.y, vx: 0, vy: 0, size: f.r * 0.9, grow: -1, life: 0.3, color: f.color });
        if (f.timer <= 0) { f.dead = true; miniBoom(f.x, f.y, g.u, f.color, st.fragHit, 0.6); }
      });
      // 화상 피해: 몇 번에 걸쳐 숫자가 따로 튀어나옴
      S.ticks.forEach((tk) => {
        if (tk.done || S.t - S.impactT < tk.at) return;
        tk.done = true;
        S.texts.push({ text: `-${tk.amount}`, x: S.foe.x + rnd(-1, 1) * g.u, y: S.foe.y - g.u * 4.6, size: g.u * 0.95, color: "#FF9F45", age: 0, life: 0.9, follow: true });
        S.foe.hp = Math.max(0, S.foe.hp - tk.amount);
      });
      // 라이벌
      const f = S.foe;
      if (f.air) {
        f.vy += H * 2.7 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.vr * dt;
        if (st.burn && R01() < 0.6) add({ kind: "fire", x: f.x + rnd(-0.6, 0.6) * g.u, y: f.y - g.u * rnd(1, 3), vx: 0, vy: -g.u * 3, size: g.u * rnd(0.3, 0.55), grow: -0.8, life: 0.4, color: R01() < 0.5 ? "#FF9F45" : "#FF611A" });
        const onFloor = f.x < g.edge;
        if (f.y >= g.gy && onFloor && f.vy > 0) {
          f.y = g.gy; f.air = false; f.vy = 0; f.rot = 0; f.slide = f.vx * 0.35; f.stun = st.stun; f.iced = st.freeze ? st.stun : 0;
          S.shake = Math.max(S.shake, g.u * 0.25);
          for (let i = 0; i < 10; i++) add({ kind: "smoke", x: f.x + rnd(-1, 1) * g.u, y: g.gy, vx: rnd(-40, 40), vy: -rnd(10, 40), drag: 2, size: g.u * rnd(0.4, 0.7), grow: 1, life: rnd(0.5, 0.8), color: "190,178,235" });
        }
        if (!onFloor) { f.fall = (f.fall || 0) + dt; f.vx *= Math.exp(-dt * 2.2); f.vy = Math.min(f.vy, H * 0.9); }
        if ((f.y > H + g.u * 8 || f.fall > 1.4) && !f.gone) {
          f.gone = true;
          for (let i = 0; i < 14; i++) { const a = rnd(0, 6.2832), v = rnd(60, 160); add({ kind: "spark", x: f.x, y: Math.min(f.y, H - g.u), vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: 2, size: rnd(1.5, 2.5), life: rnd(0.4, 0.7), color: "#FFF3B8" }); }
        }
        if (!onFloor && !f.out) { f.out = true; pop(message("resultRingOut"), "#FF7E6B"); }
      } else if (f.slide) {
        f.x += f.slide * dt; f.slide *= Math.exp(-dt * 6); if (Math.abs(f.slide) < 2) f.slide = 0;
        if (f.x > g.edge - g.u) { f.x = g.edge - g.u; f.slide = 0; }
      }
      if (!f.air && f.stun > 0) f.stun -= dt;
      f.shownHp += (f.hp - f.shownHp) * Math.min(1, dt * 6);
      if (S.hop) { S.hop += dt; if (S.hop > 1.2) S.hop = 0; }
      if (S.patch) S.patch.age += dt;
      // 파티클
      S.parts = S.parts.filter((p) => {
        p.age += dt; if (p.age >= p.life) return false;
        const k = Math.exp(-p.drag * dt);
        p.vx *= k; p.vy = p.vy * k + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        p.size = Math.max(0.1, p.size * (1 + p.grow * dt));
        if (p.bounce && p.y > g.gy && p.vy > 0 && Math.abs(p.x - g.cx) < g.rx * 0.98 && !p.bounced) { p.y = g.gy; p.vy *= -0.35; p.vx *= 0.6; p.vr *= 0.5; p.bounced = true; }
        return p.y < H + 80;
      });
      S.rings.forEach((r) => { r.age += dt; });
      S.rings = S.rings.filter((r) => r.age < r.life);
      S.texts.forEach((t) => { t.age += dt; });
      S.texts = S.texts.filter((t) => t.age < t.life);
      if (S.phase === "boom" && !S.resultShown && S.t - S.impactT > 1.55) { S.resultShown = true; S.done(); }
      if (S.resultShown && !S.parts.length && !S.texts.length && !S.frags.some((x) => !x.dead) && (!f.air || f.gone) && !f.slide && f.stun <= 0) S.idle = true;
    };

    const draw = () => {
      const g = layout(), st = S.stats, u = g.u;
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      const sx = (R01() - 0.5) * 2 * S.shake, sy = (R01() - 0.5) * 2 * S.shake;
      const z = 1 + S.punch;
      ctx.translate(W / 2 + sx, H / 2 + sy); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
      const intro = ease(clamp01(S.t / T_INTRO));
      // 별
      BG.forEach(([x, y, r, ph]) => circle(x * W - intro * 12 * (r - 1), y * H, r, `rgba(255,255,255,${(0.35 + 0.35 * Math.sin(S.t * 2 + ph)).toFixed(2)})`));
      // 경기장
      ctx.save(); ctx.globalAlpha = intro; ctx.translate(0, (1 - intro) * H * 0.25);
      ellipse(g.cx, g.gy + g.side, g.rx, g.ry, "#9C90CF");
      ctx.fillStyle = "#9C90CF"; ctx.fillRect(g.cx - g.rx, g.gy, g.rx * 2, g.side);
      ellipse(g.cx, g.gy + g.side, g.rx, g.ry, null, INK, 2);
      const top = ctx.createLinearGradient(0, g.gy - g.ry, 0, g.gy + g.ry);
      top.addColorStop(0, "#F3EFFF"); top.addColorStop(1, "#DCD3F5");
      ellipse(g.cx, g.gy, g.rx, g.ry, top, INK, 2.5);
      ellipse(g.cx, g.gy, g.rx * 0.62, g.ry * 0.6, null, "#C9C0EC", 2);
      ellipse(g.cx, g.gy, g.rx * 0.28, g.ry * 0.28, null, "#FFD25E", 2);
      ellipse(g.cx - g.rx * 0.5, g.gy - g.ry * 0.25, g.rx * 0.13, g.ry * 0.3, "#BDEBD0");
      ellipse(g.cx + g.rx * 0.24, g.gy + g.ry * 0.35, g.rx * 0.11, g.ry * 0.26, "#BDEBD0");
      crystal(g.cx - g.rx * 0.28, g.gy - g.ry * 0.55, u * 3.2, "#9FF0D0");
      crystal(g.cx + g.rx * 0.6, g.gy - g.ry * 0.5, u * 2.6, "#FFC6E0");
      if (S.scorch) ellipse(S.scorch.x, g.gy, S.scorch.r, S.scorch.r * 0.22, "rgba(40,24,80,.28)");
      if (S.patch) {
        const a = Math.min(1, S.patch.age * 3);
        ellipse(S.patch.x, g.gy, S.patch.r * a, S.patch.r * 0.24 * a, "rgba(140,224,255,.5)", "rgba(255,255,255,.8)", 2);
        for (let i = 0; i < 5; i++) { const q = (i * 0.37 + S.t * 0.4) % 1; crystal(S.patch.x + (i - 2) * S.patch.r * 0.32, g.gy + Math.sin(i * 2) * S.patch.r * 0.06, u * (0.7 + q * 0.4) * a, "#BDEBFF"); }
      }
      ctx.restore();
      // 그림자
      const f = S.foe;
      if (!f.gone && f.x < g.edge) ellipse(f.x, g.gy, u * 1.1 * Math.max(0.3, 1 - (g.gy - f.y) / H), u * 0.28, "rgba(34,23,86,.25)");
      ellipse(g.px, g.gy, u * 1.1, u * 0.28, `rgba(34,23,86,${0.25 * intro})`);
      // 라이벌 + 라이벌 행성
      const slideIn = (1 - intro) * W * 0.45;
      if (!f.gone) {
        drawKing(f.x + slideIn, f.y, u * Math.max(0.25, 1 - (f.fall || 0) * 0.55), { hood: "#FF8FAB", mitt: "#FFD25E", ears: "cat", arms: S.phase === "boom" ? "down" : "up", rot: f.air ? f.rot : 0, flip: true, alpha: intro, dizzy: S.phase === "boom", squash: !f.air && S.phase === "boom" && f.stun > 0 ? 0.94 + Math.sin(S.t * 12) * 0.03 : 1 });
        if (S.phase === "boom" && !f.air && f.stun > 0) {
          if (f.iced > 0) {
            ctx.save(); ctx.globalAlpha = Math.min(1, f.stun * 2) * 0.75;
            ctx.beginPath(); ctx.roundRect(f.x - u * 1.45, f.y - u * 4.1, u * 2.9, u * 4.2, u * 0.4);
            ctx.fillStyle = "rgba(189,235,255,.55)"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
            ctx.beginPath(); ctx.moveTo(f.x - u * 1.0, f.y - u * 3.6); ctx.lineTo(f.x - u * 0.2, f.y - u * 3.9); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.stroke();
            ctx.restore();
          }
          for (let i = 0; i < 3; i++) {
            const a = S.t * 5 + (i * 6.2832) / 3;
            label("★", f.x + Math.cos(a) * u * 1.1, f.y - u * 4.3 + Math.sin(a) * u * 0.3, u * 0.75, "#FFD25E");
          }
        }
      }
      if (S.phase !== "boom") {
        const rp = rivalPlanetPos(g);
        drawPlanet(S.rivalSprite, rp.x + slideIn, rp.y, S.Rr, S.t * 0.4, intro);
      }
      // 라이벌 이름표 + 체력
      if (!f.gone && f.x < g.edge + u * 2) {
        const nx = f.x + slideIn, ny = (S.phase === "boom" ? f.y - u * 5.2 : g.head - S.Rr * 2.1 - u * 0.8);
        ctx.save(); ctx.globalAlpha = intro;
        ctx.font = `${Math.round(u * 0.8)}px "Jua", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
        ctx.lineWidth = u * 0.2; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.strokeText(S.rivalName, nx, ny - u * 0.25);
        ctx.fillStyle = "#FFFFFF"; ctx.fillText(S.rivalName, nx, ny - u * 0.25);
        ctx.beginPath(); ctx.roundRect(nx - u * 1.4, ny, u * 2.8, u * 0.42, u * 0.21); ctx.fillStyle = INK; ctx.fill();
        if (f.shownHp > 0.5) { ctx.beginPath(); ctx.roundRect(nx - u * 1.32, ny + u * 0.08, u * 2.64 * f.shownHp / 100, u * 0.26, u * 0.13); ctx.fillStyle = f.shownHp > 35 ? "#FF7A4D" : "#FF4D6A"; ctx.fill(); }
        ctx.restore();
      }
      // 나 + 내 행성
      const hop = S.hop ? Math.abs(Math.sin(S.hop * 9)) * u * 0.9 * (1 - S.hop / 1.2) : 0;
      const myArms = S.phase === "intro" || S.phase === "aim" ? "up" : S.phase === "boom" ? "cheer" : "down";
      drawKing(g.px, g.gy - hop, u, { hood: "#C98B5A", mitt: "#FF8FAB", ears: "round", arms: myArms, alpha: intro });
      const held = heldPos(g, S.R);
      if (S.phase === "intro") {
        const k = ease(clamp01(S.t / T_INTRO));
        drawPlanet(S.mySprite, lerp(S.from.x, held.x, k), lerp(S.from.y, held.y, k), lerp(S.from.r, S.R, k), S.spin);
      } else if (S.phase === "aim") {
        const k = ease(clamp01((S.t - T_INTRO) / T_AIM)), lp = launchPos(g), rp = rivalPlanetPos(g);
        const c = { x: (lp.x + rp.x) / 2, y: Math.min(lp.y, rp.y) - H * 0.32 };
        ctx.save(); ctx.setLineDash([2, 9]); ctx.lineCap = "round"; ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${0.8 * k})`;
        ctx.beginPath(); ctx.moveTo(lp.x, lp.y);
        for (let i = 1; i <= 24 * k; i++) { const e = i / 24; ctx.lineTo(bez(lp.x, c.x, rp.x, e), bez(lp.y, c.y, rp.y, e)); }
        ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha = k; ctx.translate(rp.x, rp.y); ctx.lineWidth = 3; ctx.strokeStyle = "#FFD25E";
        ctx.beginPath(); ctx.arc(0, 0, S.Rr * 1.25, 0, 6.2832); ctx.stroke();
        ctx.beginPath(); for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { ctx.moveTo(a * S.Rr * 1.05, b * S.Rr * 1.05); ctx.lineTo(a * S.Rr * 1.55, b * S.Rr * 1.55); } ctx.stroke(); ctx.restore();
        drawPlanet(S.mySprite, lerp(held.x, lp.x, k), lerp(held.y, lp.y, k), S.R * (1 + 0.06 * Math.sin(k * 3.14)), S.spin);
      } else if (S.phase === "fly" && S.pos) {
        drawPlanet(S.mySprite, S.pos.x, S.pos.y, S.R, S.spin);
      }
      // 위성
      if (S.phase === "fly" || S.phase === "aim" || S.phase === "intro") {
        const base = S.phase === "fly" && S.pos ? S.pos : held;
        for (let k = 0; k < st.sat; k++) {
          const s = S.sats[k];
          const a = S.t * 3 + (k * 6.2832) / Math.max(1, st.sat);
          let x = base.x + Math.cos(a) * S.R * 1.45, y = base.y + Math.sin(a) * S.R * 0.4;
          if (s) { if (s.done) continue; const tp = rivalPlanetPos(g); const e = s.t * s.t; x = lerp(x, tp.x, e); y = lerp(y, tp.y, e) - Math.sin(s.t * 3.14) * H * 0.1; }
          if (S.phase !== "intro" || S.t > T_INTRO * 0.5) circle(x, y, S.R * 0.2, "#D9CDB8", INK, 2.5);
        }
      }
      // 조각
      S.frags.forEach((fr) => { if (!fr.dead) circle(fr.x, fr.y, fr.r, fr.color, INK, 2.5); });
      // 파티클: 파편·연기(보통) → 불꽃·궤적(가산)
      for (const p of S.parts) {
        const k = 1 - p.age / p.life;
        if (p.kind === "shard") {
          ctx.save(); ctx.globalAlpha = Math.min(1, k * 2.5); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.beginPath(); p.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
          ctx.fillStyle = p.color; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        } else if (p.kind === "smoke") {
          circle(p.x, p.y, p.size, `rgba(${p.color},${(0.42 * k).toFixed(3)})`);
        } else if (p.kind === "snow") {
          ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.strokeStyle = "#E6F8FF"; ctx.lineWidth = 1.6;
          ctx.beginPath(); for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3; ctx.moveTo(Math.cos(a) * p.size, Math.sin(a) * p.size); ctx.lineTo(-Math.cos(a) * p.size, -Math.sin(a) * p.size); } ctx.stroke(); ctx.restore();
        }
      }
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (const p of S.parts) {
        const k = 1 - p.age / p.life;
        if (p.kind === "fire" || p.kind === "trail" || p.kind === "core") {
          const hot = p.kind === "trail" ? 0.12 : p.kind === "core" ? 1 : 0.8;
          const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gr.addColorStop(0, `rgba(255,255,240,${(hot * k).toFixed(3)})`);
          gr.addColorStop(p.kind === "core" ? 0.5 : 0.35, hexA(p.color, (p.kind === "trail" ? 0.45 : 0.9) * k));
          gr.addColorStop(1, hexA(p.color, 0));
          circle(p.x, p.y, p.size, gr);
        } else if (p.kind === "spark") {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035);
          ctx.lineWidth = p.size; ctx.lineCap = "round"; ctx.strokeStyle = hexA(p.color, k); ctx.stroke();
        }
      }
      ctx.restore();
      // 충격파
      for (const r of S.rings) {
        if (r.age < 0) continue;
        const k = r.age / r.life, e = 1 - Math.pow(1 - k, 3);
        circle(r.x, r.y, r.r * e, null, hexA(r.color, 1 - k), Math.max(1, r.w * (1 - k)));
        ellipse(r.x, g.gy, r.r * e * 1.2, r.r * e * 0.25, null, hexA(r.color, (1 - k) * 0.6), Math.max(1, r.w * 0.5 * (1 - k)));
      }
      // 피해 숫자
      for (const t of S.texts) {
        const k = t.age / t.life, sc = k < 0.15 ? 0.6 + (k / 0.15) * 0.7 : 1.3 - Math.min(0.3, (k - 0.15) * 1.2);
        label(t.text, t.x, t.y - k * u * 2.2, t.size, t.color, Math.min(1, (1 - k) * 3), sc);
      }
      ctx.restore();
      if (S.flash > 0) {
        const c = S.flashAt || { x: W / 2, y: H / 2 }, gr = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.max(W, H) * 0.75);
        gr.addColorStop(0, `rgba(255,250,235,${(S.flash * 0.8).toFixed(3)})`);
        gr.addColorStop(0.35, `rgba(255,236,190,${(S.flash * 0.3).toFixed(3)})`);
        gr.addColorStop(1, "rgba(255,236,190,0)");
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      }
    };
    const hexA = (h, a) => { const [r, g2, b] = hex(h); return `rgba(${r},${g2},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`; };

    return {
      play: (opts) => { begin(opts.from, opts.me, opts.rival, opts.mySprite, opts.rivalSprite, opts.stats, opts.done); S.rivalName = opts.rivalName; },
      stop: () => { cancelAnimationFrame(raf); S = null; ctx.clearRect(0, 0, W, H); canvas.classList.remove("is-on"); },
      busy: () => !!S && !S.resultShown
    };
  })();

  /* 결과 카드 */
  let lastResult = null;
  const resultCard = $("lab-result");
  const renderResult = () => {
    if (!lastResult) { resultCard.hidden = true; resultCard.innerHTML = ""; return; }
    const st = lastResult, m = (v) => message("meters", { n: v.toFixed(1) });
    const title = st.ringOut ? message("resultRingOut") : st.damage >= 100 ? "KO!" : message("resultHit");
    resultCard.innerHTML = `
      <p class="lab__result-title">${esc(title)}</p>
      <dl class="lab__result-stats">
        <div><dt>${esc(message("resultDamage"))}</dt><dd>${st.damage}</dd></div>
        <div><dt>${esc(message("resultKnockback"))}</dt><dd>${esc(m(st.knock))}</dd></div>
        <div><dt>${esc(message("resultBlast"))}</dt><dd>${esc(m(st.blast))}</dd></div>
      </dl>
      <p class="lab__result-traits">${st.used.length
        ? st.used.map((id) => `<span style="--m:${traits[id].color}">${esc(localized(traits[id].name))}</span>`).join("")
        : `<em>${esc(message("resultNoTraits"))}</em>`}</p>
      <p class="lab__result-tip">${esc(message(st.ringOut ? "resultTipOut" : "resultTipMore", { need: Math.max(1, Math.ceil((RING_OUT_M - st.knock) / 0.45)) }))}</p>
      <button class="btn btn--small" type="button" data-close>${esc(message("resultAgain"))}</button>`;
    resultCard.hidden = false;
  };
  const closeResult = () => {
    if (!lastResult) return;
    lastResult = null; renderResult();
    fx.stop();
    $("lab-planet").closest(".lab__stage").classList.remove("is-firing");
  };
  resultCard.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) { closeResult(); $("lab-throw").focus(); } });

  $("lab-buttons").addEventListener("click", (e) => {
    const b = e.target.closest(".matter-btn");
    if (!b || fx.busy()) return;
    closeResult();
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
  $("lab-throw").addEventListener("click", async () => {
    if (fx.busy()) return;
    const total = totalOf(lab);
    if (!total) { closeResult(); pop(message("collectFirst"), "#C9B6FF"); return; }
    closeResult();
    const me = lab, stats = throwStats(me), rival = rivalLab();
    const svg = $("lab-planet"), stage = svg.closest(".lab__stage");
    const finish = () => {
      lab = empty(); renderLab();
      lastResult = stats; renderResult();
    };
    const [mySprite, rivalSprite] = reducedMotion() ? [] : await Promise.all([planetSprite(me), planetSprite(rival)]);
    if (!mySprite || !rivalSprite) { finish(); return; } // 모션 줄이기: 연출 없이 결과만
    // 연구소 화면의 행성 위치·크기에서 그대로 이어서 시작
    const sb = stage.getBoundingClientRect(), pb = svg.getBoundingClientRect();
    const s = Math.min(pb.width, pb.height) / 400, ox = pb.left - sb.left + (pb.width - 400 * s) / 2, oy = pb.top - sb.top + (pb.height - 400 * s) / 2;
    stage.classList.add("is-firing");
    fx.play({
      from: { x: ox + 200 * s, y: oy + 206 * s, r: radiusOf(me) * s }, me, rival, mySprite, rivalSprite, stats,
      rivalName: localized((D.characters || [])[2]?.name || { ko: "베리", en: "Berry" }), done: finish
    });
  });
  $("lab-reset").addEventListener("click", () => { if (fx.busy()) return; closeResult(); lab = start(); renderLab(); });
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
      <button type="button" class="shot__btn" data-i="${i}" aria-label="${esc(message("viewScreenshot", { index: i + 1, caption: localized(g.caption) }))}">${pic(fileName(g.image), localized(g.alt), "(min-width: 900px) 40vw, 85vw")}</button>
      <p class="shot__cap">${esc(localized(g.caption))}</p>
    </li>`).join("");
  const show = (i) => {
    cur = (i + G.length) % G.length;
    const g = G[cur], name = fileName(g.image);
    lbImg.src = `${IMG}${name}-1920.webp`;
    lbImg.srcset = `${IMG}${name}-1280.webp 1280w, ${IMG}${name}-1920.webp 1920w`;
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
    renderResult();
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
