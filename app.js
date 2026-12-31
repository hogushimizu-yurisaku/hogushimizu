(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- アイコン ---------- */
  const ICONS = {
    youtube:  '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2l5 2.8-5 2.8z"/>',
    tiktok:   '<path d="M14 3.5v11.2a4.3 4.3 0 1 1-4.3-4.3M14 3.5c.4 2.9 2.4 4.7 5.3 4.9"/>',
    instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>',
    x:        '<path d="M4 4l11.5 16H20L8.5 4zM4 20l6.8-7.2M20 4l-6.8 7.2"/>',
    threads:  '<path d="M18.5 8c-1-3-3.4-4.5-6.5-4.5C7.5 3.5 5 6.8 5 12s2.500 8.500 7 8.500c3.500 0 6-2 6-4.700 0-4.500-8-5-8-1.800 0 2.800 5.500 3 6-1.500.3-3-1.500-4.500-4-4.500-1.500 0-2.700.6-3.400 1.700"/>',
    mail:     '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M4.5 8l7.500 5.500L19.500 8"/>',
    link:     '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500"/>',
    star:     '<path d="M12 3c.8 5 4 8.200 9 9-5 .8-8.200 4-9 9-.8-5-4-8.200-9-9 5-.8 8.200-4 9-9z"/>',
  };

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const icon = (name) => {
    const box = el("span", "icon");
    if (Object.hasOwn(ICONS, name || "")) {
      box.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
    } else if (name) {
      const img = el("img"); img.src = name; img.alt = ""; box.append(img);
    } else return icon("star");
    return box;
  };

  // https / http / mailto 以外のURLはリンクにしない
  const safeUrl = (u) => {
    const s = String(u || "").trim();
    // このサイト内の別ページ(例: sakura.html)も許可。javascript: など他の形式は許可しない
    return /^(https?:\/\/|mailto:)/i.test(s) || /^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*\.html$/.test(s) ? s : "";
  };

  let toastTimer;
  const toast = (msg) => {
    $("toast").textContent = msg;
    $("toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("show"), 1800);
  };

  const linkBox = (item, cls) => {
    const url = safeUrl(item.url);
    const a = el(url ? "a" : "button", cls);
    if (url) {
      a.href = url;
      if (/^https?:/i.test(url)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    } else {
      a.type = "button";
      a.addEventListener("click", () => toast("ただいま準備中です ✦"));
    }
    return a;
  };

  const section = (en, ja, body) => {
    const s = el("section", "section reveal");
    const h = el("h2", "heading");
    h.append(el("span", "en", en), el("span", "ja", ja));
    s.append(h, body);
    return s;
  };

  const rows = (items) => {
    const list = el("div", "list");
    for (const item of items) {
      const a = linkBox(item, "glass row");
      const text = el("span", "text");
      text.append(el("span", "title", item.title));
      const note = safeUrl(item.url) ? item.note : "準備中";
      if (note) text.append(el("span", "note", note));
      a.append(icon(item.icon), text, el("span", "arrow", "›"));
      list.append(a);
    }
    return list;
  };

  const videos = (items) => {
    const list = el("div", "list");
    for (const item of items) {
      const a = linkBox(item, "glass video");
      const thumb = el("span", "thumb");
      if (item.image) {
        const img = el("img"); img.src = item.image; img.alt = ""; img.loading = "lazy";
        thumb.append(img);
      }
      const text = el("span", "text");
      text.append(el("span", "title", item.title));
      a.append(thumb, text, el("span", "arrow", "›"));
      list.append(a);
    }
    return list;
  };

  const cards = (items) => {
    const grid = el("div", "grid");
    for (const item of items) {
      const a = linkBox(item, "glass card");
      const thumb = el("span", "thumb");
      if (item.image) {
        const img = el("img"); img.src = item.image; img.alt = ""; img.loading = "lazy";
        thumb.append(img);
      }
      const text = el("span", "text");
      if (item.tag) text.append(el("span", "tag", item.tag));
      text.append(el("span", "title", item.title));
      a.append(thumb, text);
      grid.append(a);
    }
    return grid;
  };

  function render() {
    const site = window.SITE;
    if (!site) {
      $("contents").append(el("p", "notice", "config.js に書きまちがいがあります。「 \" 」や「 , 」が消えていないか確認してください。"));
      return;
    }
    if (document.body.dataset.layout === "custom") return;   // 独自レイアウトのページは night.js が組み立てる
    const p = site.profile || {};
    const frame = el("div", "frame");
    const img = el("img"); img.src = p.photo || "images/profile.svg"; img.alt = p.name || "プロフィール写真";
    img.addEventListener("error", () => { img.src = "images/profile.svg"; }, { once: true });
    frame.append(img);
    const portrait = el("div", "portrait");
    portrait.append(el("i", "orbit"), frame, el("i", "spark s1"), el("i", "spark s2"), el("i", "spark s3"));
    $("profile").append(portrait, el("p", "catch", p.catchcopy), ...(p.nameEn ? [el("p", "name-en", p.nameEn)] : []), el("h1", "name", p.name), el("p", "bio", p.bio));
    if (p.more) {
      const more = el("details", "more");
      const label = el("summary", "glass", "もっと読む");
      more.addEventListener("toggle", () => { label.textContent = more.open ? "閉じる" : "もっと読む"; });
      more.append(label, el("p", "bio", p.more));
      $("profile").append(more);
    }
    if (p.name) document.title = `${p.name} | Links`;

    const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
    const all = {
      youtube: ["YouTube", "メインの活動", list(site.youtube), rows],
      start: ["Welcome", "初めましての方はこちら", list(site.start), cards],
      picks: ["Pick up", "気になるテーマから", list(site.picks), videos],
      duo: ["Hogushimizu", "2人組「ほぐし水」のSNS", list(site.duo), rows],
      personal: ["Yuri", "ゆり個人のSNS", list(site.personal), rows],
      sakura: ["Sakura", "Sakuraのリンク", list(site.sakura), rows],
      others: ["Contact", "お問い合わせ・リンク", list(site.others), rows],
    };
    // <body data-sections="sakura,youtube,..."> があれば、そのページだけ欄と順番を変える
    const order = (document.body.dataset.sections || "youtube,start,picks,duo,personal,sakura,others").split(",");
    const blocks = order.map((k) => all[k.trim()]).filter(Boolean);
    for (const [en, ja, items, make] of blocks) {
      if (items.length) $("contents").append(section(en, ja, make(items)));
    }
    $("footer").textContent = site.footer || "";
  }

  /* ---------- 雲(最初に1回だけ描いて、あとはCSSでゆっくり流す) ---------- */
  function makeClouds() {
    if (!$("clouds")) return;      // 空のない別デザインでは何もしない
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const draw = () => {
      const c = el("canvas", "cloud"); c.width = 600; c.height = 260;
      const g = c.getContext("2d");
      for (let i = 0; i < 46; i++) {
        const t = rnd();
        const x = 90 + t * 420;
        const hump = Math.sin(t * Math.PI);
        const r = 22 + hump * 48 * (0.5 + rnd() / 2);
        const y = 185 - hump * 70 * rnd() - r * 0.15;
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, "rgba(255,255,255,.75)");
        grd.addColorStop(0.55, "rgba(255,255,255,.38)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
      return c;
    };
    for (let i = 1; i <= 5; i++) {
      const c = draw(); c.classList.add(`c${i}`); $("clouds").append(c);
    }
  }

  /* ---------- 星・光の粒・泡 ---------- */
  function startSky() {
    if (!$("stars")) return;
    const canvas = $("stars");
    const ctx = canvas.getContext("2d");
    const sprite = (size, paint) => {
      const c = document.createElement("canvas"); c.width = c.height = size;
      paint(c.getContext("2d"), size / 2);
      return c;
    };
    const halo = (g, m, inner, outer) => {
      const grd = g.createRadialGradient(m, m, 0, m, m, m);
      grd.addColorStop(0, inner); grd.addColorStop(1, outer);
      g.fillStyle = grd; g.fillRect(0, 0, m * 2, m * 2);
    };
    const starImg = sprite(64, (g, m) => {
      halo(g, m, "rgba(255,255,255,.75)", "rgba(190,225,255,0)");
      g.fillStyle = "#fff";
      g.beginPath();
      g.moveTo(m, 2);
      g.quadraticCurveTo(m + 3, m - 3, 62, m);
      g.quadraticCurveTo(m + 3, m + 3, m, 62);
      g.quadraticCurveTo(m - 3, m + 3, 2, m);
      g.quadraticCurveTo(m - 3, m - 3, m, 2);
      g.fill();
    });
    const dotImg = sprite(32, (g, m) => halo(g, m, "rgba(255,255,255,1)", "rgba(255,255,255,0)"));
    const bubbleImg = sprite(128, (g, m) => {
      const body = g.createRadialGradient(m, m, m * 0.5, m, m, m - 2);
      body.addColorStop(0, "rgba(255,255,255,0)");
      body.addColorStop(0.82, "rgba(190,228,255,.22)");
      body.addColorStop(0.94, "rgba(225,215,255,.45)");
      body.addColorStop(1, "rgba(255,255,255,.85)");
      g.fillStyle = body; g.beginPath(); g.arc(m, m, m - 2, 0, 7); g.fill();
      g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 4; g.lineCap = "round";
      g.beginPath(); g.arc(m, m, m * 0.7, 3.5, 4.3); g.stroke();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(m * 1.4, m * 1.45, 4, 0, 7); g.fill();
    });

    let w = 0, h = 0, stars = [], dust = [], bubbles = [], bursts = [], shoot = null, nextShoot = 6;
    const rand = (a, b) => a + Math.random() * (b - a);
    const make = (n, fn) => Array.from({ length: n }, fn);

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const nw = canvas.clientWidth, nh = canvas.clientHeight;
      const keep = nw === w && stars.length;   // スマホのバー開閉では配置を変えない
      w = nw; h = nh;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!keep) {
        const k = Math.min(Math.max((w * h) / 330000, 1), 2.6);
        stars = make(Math.round(46 * k), () => ({
          x: rand(0, w), y: Math.pow(Math.random(), 1.6) * h,
          s: Math.random() < 0.12 ? rand(18, 28) : rand(5, 13),
          p: rand(0, 6.3), v: rand(0.5, 1.4),
        }));
        dust = make(Math.round(26 * k), () => ({
          x: rand(0, w), y: rand(0, h), s: rand(3, 9), p: rand(0, 6.3), v: rand(3, 10),
        }));
        bubbles = make(Math.round(9 * k), () => ({
          x: rand(0, w), y: rand(0, h), s: rand(14, 62), p: rand(0, 6.3), v: rand(8, 22),
        }));
      }
      if (reduce) draw(0, 0);
    }

    const put = (img, x, y, s, a) => {
      ctx.globalAlpha = a;
      ctx.drawImage(img, x - s / 2, y - s / 2, s, s);
    };

    function draw(t, dt) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.25 + 0.75 * Math.pow((Math.sin(t * s.v + s.p) + 1) / 2, 2);
        put(starImg, s.x, s.y, s.s * (0.85 + a * 0.15), a);
      }
      for (const d of dust) {
        d.y -= d.v * dt; if (d.y < -10) { d.y = h + 10; d.x = rand(0, w); }
        put(dotImg, d.x + Math.sin(t * 0.3 + d.p) * 14, d.y, d.s, 0.35 + 0.45 * Math.abs(Math.sin(t * 0.6 + d.p)));
      }
      for (const b of bubbles) {
        b.y -= b.v * dt; if (b.y < -b.s) { b.y = h + b.s; b.x = rand(0, w); }
        put(bubbleImg, b.x + Math.sin(t * 0.45 + b.p) * 18, b.y, b.s, 0.8);
      }
      // ときどき流れ星
      if (!shoot && t > nextShoot) shoot = { x: rand(w * 0.3, w), y: rand(0, h * 0.3), age: 0 };
      if (shoot) {
        shoot.age += dt; shoot.x -= 260 * dt; shoot.y += 120 * dt;
        const a = Math.sin(Math.min(shoot.age / 1.3, 1) * Math.PI);
        const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x + 90, shoot.y - 42);
        g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = a; ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x + 90, shoot.y - 42); ctx.stroke();
        if (shoot.age > 1.3) { shoot = null; nextShoot = t + rand(9, 18); }
      }
      // タップしたところに小さな星
      bursts = bursts.filter((p) => (p.age += dt) < 0.9);
      for (const p of bursts) {
        put(starImg, p.x + p.dx * p.age, p.y + p.dy * p.age, p.s, 1 - p.age / 0.9);
      }
      ctx.globalAlpha = 1;
    }

    addEventListener("resize", resize);
    resize();
    if (reduce) return;   // 「視差効果を減らす」設定の人には静止した空を表示

    addEventListener("pointerdown", (e) => {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.283 + rand(0, 0.6), v = rand(25, 60);
        bursts.push({ x: e.clientX, y: e.clientY, dx: Math.cos(a) * v, dy: Math.sin(a) * v, s: rand(8, 17), age: 0 });
      }
    }, { passive: true });

    let last = 0, clock = 0;
    const loop = (now) => {
      requestAnimationFrame(loop);
      if (now - last < 32) return;          // 約30コマ/秒で電池を節約
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now; clock += dt;
      draw(clock, dt);
    };
    requestAnimationFrame(loop);
  }

  window.SITE_UI = { el, icon, safeUrl, linkBox, section };   // night.js が使う
  render();
  makeClouds();
  startSky();
})();
