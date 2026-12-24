(function () {
  var STATUS = {
    released: "Released",
    development: "In Development",
    upcoming: "Coming Soon"
  };

  var ICONS = {
    threads: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M20 8C19 4 16.3 2 12 2 6 2 3 5.8 3 12s3 10 9 10c4.8 0 8-2.4 8-6 0-3.2-3.3-5.2-8-5.2-2.7 0-4.4 1.3-4.4 3.3 0 1.8 1.6 3 3.6 3 3.1 0 4.4-2.3 4.4-5.9 0-3-1.4-4.7-4-4.7-1.5 0-2.7.6-3.5 1.7"/>',
    tiktok: '<path d="M13 2h3.5A5.5 5.5 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.9V16A6.5 6.5 0 1 1 11 9.58v3.6A3 3 0 1 0 13 16Z"/>',
    mail: '<path d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.5L2 6.5V6a1 1 0 0 1 1-1Zm-1 4 10 6.3L22 9v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z"/>',
    youtube: '<path fill-rule="evenodd" d="M4 5h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm6 3.5v7l6-3.5Z"/>',
    x: '<path d="M2 3h6.3l4.3 6L18 3h3l-7 8 8 10h-6.3l-4.9-6.5L5 21H2l7.5-8.5Zm4 1.8L17 19.2h1.8L8 4.8Z"/>',
    instagram: '<path fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>',
    discord: '<path fill-rule="evenodd" d="M8.5 4 5 5.2C2.5 9 1.6 13 2 17.5A15 15 0 0 0 7 20l1.2-2c2.5.7 5.1.7 7.6 0L17 20a15 15 0 0 0 5-2.5c.5-5-.7-9-3-12.3L15.5 4l-.7 1.4a14 14 0 0 0-5.6 0ZM8.7 10a1.8 2 0 1 1 0 4 1.8 2 0 0 1 0-4Zm6.6 0a1.8 2 0 1 1 0 4 1.8 2 0 0 1 0-4Z"/>'
  };

  var ARROW = '<svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg>';
  var BLANK = '<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="60" cy="40" r="20"/><path d="M42 48C22 58 12 62 14 56s16-16 30-23M78 32c20-10 30-14 28-8S90 40 76 47c-12 6-24 9-34 11"/><path d="M20 14v8m-4-4h8M100 60v8m-4-4h8"/></svg>';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function linkTo(a, url) {
    a.href = url;
    if (/^https?:\/\//.test(url)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  }

  function gameCard(g) {
    var status = STATUS[g.status] ? g.status : "upcoming";
    var item = el("article", "game game--" + status);
    item.dataset.status = status;

    var card = el(g.url ? "a" : "div", "game__card");
    if (g.url) linkTo(card, g.url);

    var cover = el("div", "game__cover");
    if (g.cover) {
      var img = el("img");
      img.src = g.cover;
      img.alt = "";
      img.loading = "lazy";
      if (g.focus) img.style.objectPosition = g.focus;
      var picture = el("picture");
      if (g.coverMobile) {
        var source = el("source");
        source.media = "(max-width: 760px)";
        source.srcset = g.coverMobile;
        picture.appendChild(source);
      }
      picture.appendChild(img);
      cover.appendChild(picture);
    } else {
      var blank = el("div", "game__blank");
      blank.innerHTML = BLANK;
      cover.appendChild(blank);
    }
    cover.appendChild(el("h3", "game__title", g.title));

    var facts = [g.genre].concat(g.platforms || []).filter(function (v) {
      return v && v !== "TBA";
    });

    // 모바일: 커버 위 태그 하나
    var tags = el("div", "game__tags");
    tags.appendChild(el("span", "pill", facts[0] || STATUS[status]));
    cover.appendChild(tags);
    card.appendChild(cover);

    // 데스크톱: 커버 아래 상태 · 장르 · 화살표
    var info = el("div", "game__info");
    info.appendChild(el("span", "pill", STATUS[status]));
    if (facts.length) info.appendChild(el("span", null, facts.join(" / ")));
    if (g.url) {
      var go = el("span", "game__go");
      go.innerHTML = ARROW;
      info.appendChild(go);
    }
    card.appendChild(info);
    item.appendChild(card);
    return item;
  }

  function renderGames() {
    var games = window.TEOME_GAMES || [];
    var list = document.getElementById("games-list");
    games.forEach(function (g) { list.appendChild(gameCard(g)); });
    document.getElementById("games-count").textContent = games.length + (games.length === 1 ? " Title" : " Titles");

    // 목록에 실제로 있는 상태만 필터로 표시
    var box = document.getElementById("games-filters");
    var used = Object.keys(STATUS).filter(function (s) { return list.querySelector(".game--" + s); });
    if (used.length < 2) return;
    ["all"].concat(used).forEach(function (s) {
      var b = el("button", null, s === "all" ? "All" : STATUS[s]);
      b.type = "button";
      b.setAttribute("aria-pressed", String(s === "all"));
      b.addEventListener("click", function () {
        box.querySelectorAll("button").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        applyFilter(s);
      });
      box.appendChild(b);
    });

    function applyFilter(s) {
      list.querySelectorAll(".game").forEach(function (c) { c.hidden = s !== "all" && c.dataset.status !== s; });
    }
    // 필터가 없는 데스크톱 폭으로 바뀌면 전체 목록으로 되돌림
    window.matchMedia("(min-width: 761px)").addEventListener("change", function (e) {
      if (e.matches) box.firstChild.click();
    });
  }

  function renderSocials(box, socials) {
    (socials || []).forEach(function (s) {
      if (!s.url || !ICONS[s.icon]) return;
      var a = el("a");
      linkTo(a, s.url);
      a.setAttribute("aria-label", s.label);
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ICONS[s.icon] + "</svg>";
      box.appendChild(a);
    });
  }

  function philosophyToggle() {
    var btn = document.getElementById("philo-toggle");
    var panel = document.getElementById("pillars");
    btn.addEventListener("click", function () {
      btn.setAttribute("aria-expanded", String(panel.classList.toggle("is-open")));
    });
  }

  // 현재 보고 있는 섹션을 메뉴에 표시
  function navState() {
    var links = [].slice.call(document.querySelectorAll(".nav__links a"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    function update() {
      var current = 0;
      sections.forEach(function (s, i) {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.45) current = i;
      });
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = links.length - 1;
      links.forEach(function (a, i) { a.classList.toggle("is-active", i === current); });
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  renderGames();
  renderSocials(document.getElementById("hero-socials"), window.TEOME_HERO_SOCIALS);
  renderSocials(document.getElementById("socials"), window.TEOME_SOCIALS);
  philosophyToggle();
  navState();
})();
