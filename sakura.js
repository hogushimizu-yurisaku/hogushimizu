/* さくらのページ。写真・ひとこと・SNSは config.js(members の sakura と sakura)から読みます */
(() => {
  "use strict";
  // お仕事の連絡先:url に "mailto:メールアドレス" か問い合わせフォームのURLを入れると、ボタンが出ます
  const CONTACT = { title: "Contact", url: "" };

  const ui = window.SITE_UI, site = window.SITE;
  if (!ui || !site) return;
  const { el, icon, linkBox, safeUrl, section } = ui;
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  const me = list(site.members).find((m) => m.id === "sakura") || {};
  const profile = document.getElementById("profile"), main = document.getElementById("contents");

  /* ---- 表紙 ---- */
  const frame = el("div", "frame");
  const photo = el("img");
  photo.src = me.photo || "images/profile.svg";
  photo.alt = `${me.name || "さくら"}の写真`;
  frame.append(photo);
  const portrait = el("div", "portrait");
  const lines = el("div", "coverlines");
  lines.append(el("div", "line-en", "Actress"));
  portrait.append(frame, lines);
  profile.append(
    el("div", "issue", "A WHITE STORY — DECEMBER 2026"),
    el("div", "masthead", "SAKURA"),
    portrait,
    el("p", "catch", me.catchcopy),
    el("h1", "name", me.name || "さくら"),
    el("p", "bio", me.comment),
  );
  if (safeUrl(CONTACT.url)) {
    const a = linkBox(CONTACT, "contact-btn");
    a.append(icon("mail"), el("span", "c-title", CONTACT.title));
    const wrap = el("div", "contact-wrap");
    wrap.append(el("p", "bio", "お仕事のご依頼はこちらまで"), a);
    profile.append(wrap);
  }

  /* ---- 部品 ---- */
  const rows = (items) => {
    const box = el("div");
    for (const item of items) {
      const a = linkBox(item, "row");
      const text = el("span", "text");
      text.append(el("span", "title", item.title));
      if (item.note) text.append(el("span", "note", item.note));
      a.append(icon(item.icon), text, el("span", "arrow"));
      box.append(a);
    }
    return box;
  };
  const thumb = (item) => {
    const t = el("span", "thumb");
    if (item.image) { const i = el("img"); i.src = item.image; i.alt = ""; i.loading = "lazy"; t.append(i); }
    return t;
  };
  const cards = (items) => {
    const grid = el("div", "grid");
    for (const item of items) {
      const a = linkBox(item, "card");
      const text = el("span", "text");
      text.append(el("span", "title", item.title));
      a.append(thumb(item), text);
      grid.append(a);
    }
    return grid;
  };
  const add = (target, en, ja, items, make) => { if (items.length) target.append(section(en, ja, make(items))); };

  /* ---- PCは右側:プロフィールとさくらのSNS ---- */
  const facts = [["MBTI", me.mbti], ...list(me.facts).filter((f) => f[0] !== "カラー")].filter((f) => f[1]);
  if (facts.length || me.other) {
    const box = el("div");
    const dl = el("dl", "facts");
    for (const [k, v] of facts) {
      const row = el("div");
      row.append(el("dt", "", k), el("dd", "", v));
      dl.append(row);
    }
    box.append(dl);
    if (me.other) {      // 他己紹介も同じ欄の中に
      const voice = el("div", "voice");
      voice.append(el("p", "voice-from", `他己紹介 ― ${me.other.from}`), el("p", "", me.other.text));
      box.append(voice);
    }
    main.append(section("Profile", "プロフィール", box));
  }
  add(main, "Follow", "さくらのSNS", [
    ...list(site.sakura),
    ...(me.video ? [{ title: `${me.mbti}の動画`, note: "さくらのタイプの話", icon: "youtube", url: me.video }] : []),
  ], rows);

  /* ---- 下:ほぐし水(チャンネルとおすすめ動画) ---- */
  const duo = el("div", "duo-area");
  const box = el("div");
  box.append(rows(list(site.youtube)));
  if (list(site.start).length) box.append(el("p", "sub-head", "おすすめ動画"), cards(list(site.start)));
  box.append(rows([{ title: "ほぐし水ページ", note: "2人のページはこちら", icon: "star", url: "index.html" }]));
  duo.append(section("Hogushimizu", "ほぐし水", box));
  main.after(duo);
  document.title = `${me.name || "さくら"} | Links`;
  document.getElementById("footer").textContent = "© Sakura";
})();
