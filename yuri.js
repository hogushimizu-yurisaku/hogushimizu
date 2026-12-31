/* ゆりのリンクページ。写真・ひとこと・SNSは config.js(members の yuri と personal)から読みます */
(() => {
  "use strict";
  // 「もっと読む」の中の文章。ここを書き換えれば変わります(空の行で段落が分かれます)
  const STORY = `私が将来つくりたいのは、人と人が自然に出会い、お互いにとって素敵な関係を築ける場所。

恋愛や婚活を、単にサービスとして提供するのではなく、一人ひとりが本当に良い出会いに巡り合えるような仕組みをつくりたいと思っています。

現在はその第一歩として、YouTubeを通じて恋愛や人間関係について発信中です。

これからも、誰かの役に立つコンテンツやサービスを少しずつ形にしていきたいと思っています。

どうぞよろしくお願いします。`;

  const NAME = "佐伯悠里";   // このページに出る名前

  const ui = window.SITE_UI, site = window.SITE;
  if (!ui || !site) return;
  const { el, icon, linkBox, section } = ui;
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  const me = list(site.members).find((m) => m.id === "yuri") || {};
  const profile = document.getElementById("profile"), main = document.getElementById("contents");

  const frame = el("div", "frame");
  const photo = el("img");
  photo.src = me.photo || "images/profile.svg";
  photo.alt = `${NAME}の写真`;
  frame.append(photo);
  const portrait = el("div", "portrait");
  portrait.append(el("i", "orbit"), frame, el("i", "spark s1"), el("i", "spark s2"), el("i", "spark s3"));
  profile.append(portrait, el("p", "name-en", "Yuri"), el("h1", "name", NAME));

  const tags = el("div", "tags");
  for (const t of [me.mbti, ...list(me.tags)].filter(Boolean)) tags.append(el("span", "tag-glow", `# ${t}`));
  profile.append(tags);
  if (me.catchcopy) profile.append(el("p", "yuri-catch", `「${me.catchcopy}」`));
  if (me.comment) profile.append(el("p", "bio", me.comment));

  const more = el("details", "more");
  const label = el("summary", "glass", "もっと読む");
  more.addEventListener("toggle", () => { label.textContent = more.open ? "閉じる" : "もっと読む"; });
  more.append(label, el("p", "bio", STORY));
  profile.append(more);

  const rows = (items) => {
    const box = el("div", "list");
    for (const item of items) {
      const a = linkBox(item, "glass row");
      const text = el("span", "text");
      text.append(el("span", "title", item.title));
      if (item.note) text.append(el("span", "note", item.note));
      a.append(icon(item.icon), text, el("span", "arrow", "→"));
      box.append(a);
    }
    return box;
  };
  const add = (en, ja, items) => { if (items.length) main.append(section(en, ja, rows(items))); };

  add("Follow", "ゆりのSNS", [...list(site.personal), { title: "ほぐし水ページ", note: "2人のページはこちら", icon: "star", url: "index.html" }]);
  add("YouTube", "2人で発信しています", [
    ...list(site.youtube),
    ...(me.video ? [{ title: `${me.mbti}の動画`, note: "ゆりのタイプの話", icon: "star", url: me.video }] : []),
  ]);
  /* おすすめ動画:右から左へ流れる。config.js の latest・start・picks から読みます */
  const videos = [...list(site.latest), ...list(site.start), ...list(site.picks)];
  if (videos.length) {
    const marquee = el("div", "marquee"), track = el("div", "m-track");
    const card = (item) => {
      const a = linkBox(item, "video-card");
      const thumb = el("span", "v-thumb");
      if (item.image) { const i = el("img"); i.src = item.image; i.alt = ""; thumb.append(i); }
      a.append(thumb, el("span", "v-title", item.title));
      return a;
    };
    for (const copy of [false, true]) {      // 同じ並びを2組つなげて、切れ目なく流す
      const set = el("div", "m-set");
      if (copy) set.setAttribute("aria-hidden", "true");
      for (const item of videos) {
        const a = card(item);
        if (copy) a.tabIndex = -1;
        set.append(a);
      }
      track.append(set);
    }
    track.style.animationDuration = `${videos.length * 7}s`;   // 数字を小さくすると速くなる
    marquee.append(track);
    document.getElementById("videos").append(section("Movie", "おすすめ動画", marquee));
  }
  document.title = `${NAME} | Links`;
  document.getElementById("footer").textContent = "© Yuri";
})();
