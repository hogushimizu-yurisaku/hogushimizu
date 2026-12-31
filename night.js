/* ほぐし水ページ(night.html)専用:見たくなる構成で組み立てる。中身は config.js から読みます */
(() => {
  "use strict";
  const ui = window.SITE_UI, site = window.SITE;
  if (!ui || !site) return;
  const { el, icon, linkBox, safeUrl, section } = ui;
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  const p = site.profile || {};
  const NAME = "ほぐし水", NAME_EN = "Hogushimizu";
  const $ = (id) => document.getElementById(id);
  const img = (src, alt, cls) => { const i = el("img", cls); i.src = src; i.alt = alt || ""; i.loading = "lazy"; return i; };

  /* ---- 1. 表紙:2人の写真 ---- */
  const hero = $("profile");
  const stage = el("div", "duo");
  const frame = el("div", "duo-frame");
  const photo = img(p.duoPhoto || p.photo || "images/profile.svg", "ほぐし水の2人");
  photo.loading = "eager";
  photo.addEventListener("error", () => { photo.src = "images/profile.svg"; }, { once: true });
  frame.append(photo);
  stage.append(el("i", "spark s1"), el("i", "spark s2"), el("i", "spark s3"), frame);
  hero.append(stage, el("p", "catch", p.catchcopy), el("p", "name-en", NAME_EN), el("h1", "name", NAME), el("p", "bio", p.bio));
  if (p.more) {
    const more = el("details", "more");
    const label = el("summary", "glass", "もっと読む");
    more.addEventListener("toggle", () => { label.textContent = more.open ? "閉じる" : "もっと読む"; });
    more.append(label, el("p", "bio", p.more));
    hero.append(more);
  }
  document.title = `${NAME} | Links`;

  const main = $("contents");

  /* ---- 2. YouTube(いちばん目立つ大きなボタン) ---- */
  for (const item of list(site.youtube)) {
    const a = linkBox(item, "glass feature");
    const text = el("span", "text");
    text.append(el("span", "kicker", "YouTube"), el("span", "title", item.title), el("span", "note", "チャンネル登録はこちら"));
    a.append(icon("youtube"), text, el("span", "play-pill", "▶"));
    const wrap = el("div", "reveal");
    wrap.append(a);
    main.append(wrap);
  }

  /* ---- 3. 動画(横にスワイプ) ---- */
  const videos = [...list(site.latest).map((v) => ({ tag: "最新動画", ...v })), ...list(site.start).map((v) => ({ tag: "はじめましてはここから", ...v })), ...list(site.picks)];
  if (videos.length) {
    const track = el("div", "track");
    for (const item of videos) {
      const a = linkBox(item, "glass slide");
      const thumb = el("span", "thumb");
      if (item.image) thumb.append(img(item.image, ""));
      thumb.append(el("i", "play"));
      const text = el("span", "text");
      if (item.tag) text.append(el("span", "tag", item.tag));
      text.append(el("span", "title", item.title));
      a.append(thumb, text);
      track.append(a);
    }
    const box = el("div");
    box.append(track);
    main.append(section("Watch", "まずはここから見てみて", box));
    flow(track);
  }

  /* 動画の列を、1枚ずつ送る(指で動かすこともできます) */
  function flow(track) {
    const WAIT = 2800;   // 1枚を見せる時間(ミリ秒)
    const MOVE = 800;    // 次の1枚に動く時間(ミリ秒)
    const cards = [...track.children], count = cards.length;
    for (const card of cards) {          // 同じ並びをもう1組つなげて、切れ目なく回す
      const copy = card.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.tabIndex = -1;
      track.append(copy);
    }
    track.classList.add("flowing");

    // i番目のカードが真ん中に来る位置
    const pitch = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
    const side = () => (track.clientWidth - track.children[0].offsetWidth) / 2;
    const spot = (i) => i * pitch() - side();
    const wrap = (i) => ((i - 1) % count + count) % count + 1;   // 1〜count にそろえる

    let index = count, move = null, next = 0, placed = 0, held = false, touched = false;
    const hold = () => { held = true; touched = true; move = null; };
    const release = () => { if (held) { held = false; next = performance.now() + WAIT; } };
    const byHand = () => { touched = true; move = null; next = performance.now() + WAIT; };
    track.addEventListener("pointerdown", hold);
    track.addEventListener("touchstart", hold, { passive: true });
    for (const type of ["pointerup", "pointercancel", "touchend", "touchcancel"]) window.addEventListener(type, release, { passive: true });
    track.addEventListener("wheel", byHand, { passive: true });
    track.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) { byHand(); next = Infinity; } });
    track.addEventListener("focusout", () => { next = performance.now() + WAIT; });

    const step = (now) => {
      requestAnimationFrame(step);
      if (pitch() <= 0) return;
      if (placed !== track.clientWidth) {   // 最初と、画面の幅が変わったときに位置を合わせる
        placed = track.clientWidth;
        move = null;
        track.scrollLeft = spot(index);
        next = now + WAIT;
      }
      if (held) return;
      if (move) {
        const t = Math.min((now - move.start) / MOVE, 1);
        const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        track.scrollLeft = move.from + (move.to - move.from) * eased;
        if (t === 1) { move = null; next = now + WAIT; }
        return;
      }
      if (now < next) return;
      if (touched) {                        // 指で動かしたあとは、いちばん近いカードから続ける
        index = wrap(Math.round((track.scrollLeft + side()) / pitch()));
        touched = false;
      } else {
        if (index > count) index -= count;  // 2組目の先まで来たら、同じ絵の1組目に戻る
        track.scrollLeft = spot(index);
        index += 1;
      }
      move = { from: track.scrollLeft, to: spot(index), start: now };
    };
    requestAnimationFrame(step);
  }

  /* ---- 4. ほぐし水のSNS(丸いアイコンを横に並べる) ---- */
  const duo = list(site.duo);
  if (duo.length) {
    const grid = el("div", "bubbles");
    for (const item of duo) {
      const a = linkBox(item, "bubble");
      a.append(icon(item.icon), el("span", "label", item.title));
      grid.append(a);
    }
    main.append(section("Follow", "ほぐし水のSNS", grid));
  }

  /* ---- 5. 2人それぞれのアカウント ---- */
  const members = [["Yuri", "ゆり", list(site.personal)], ["Sakura", "さくら", list(site.sakura)]].filter((m) => m[2].length);
  if (members.length) {
    const grid = el("div", "members");
    for (const [en, ja, items] of members) {
      const card = el("div", "panel");
      const head = el("div", "m-head");
      head.append(el("span", "m-en", en), el("span", "m-ja", ja));
      const member = list(site.members).find((m) => m.id === en.toLowerCase());
      if (member) {
        const face = el("a", "m-icon");
        face.href = `members.html#${member.id}`;
        face.append(img(member.icon, `${ja}の紹介を見る`), el("span", "m-more", "紹介を見る"));
        head.append(face);
      }
      card.append(head);
      const pageUrl = (site.pages || {})[en.toLowerCase()];
      if (pageUrl) {
        const pg = linkBox({ url: pageUrl }, "chip pagelink");
        pg.append(icon("star"), el("span", "chip-title", `${ja}のページ`), el("span", "go", "→"));
        card.append(pg);
      }
      for (const item of items) {
        const a = linkBox(item, "chip");
        a.append(icon(item.icon), el("span", "chip-title", item.title));
        if (!safeUrl(item.url)) a.append(el("span", "soon", "準備中"));
        card.append(a);
      }
      grid.append(card);
    }
    main.append(section("Members", "2人それぞれのアカウント", grid));
  }

  /* ---- 6. お問い合わせ ---- */
  const others = list(site.others);
  if (others.length) {
    const box = el("div", "list");
    for (const item of others) {
      const a = linkBox(item, "glass row");
      const text = el("span", "text");
      text.append(el("span", "title", item.title));
      if (item.note) text.append(el("span", "note", item.note));
      a.append(icon(item.icon), text, el("span", "arrow", "›"));
      box.append(a);
    }
    main.append(section("Contact", "お問い合わせ", box));
  }
  $("footer").textContent = "© ほぐし水";
})();
