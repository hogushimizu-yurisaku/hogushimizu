/* メンバー紹介ページ:アイコンを押すと、くわしい紹介が開きます。中身は config.js の members から読みます */
(() => {
  "use strict";
  const ui = window.SITE_UI, site = window.SITE;
  if (!ui || !site) return;
  const { el, icon, linkBox } = ui;
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  const img = (src, alt, cls) => { const i = el("img", cls); i.src = src; i.alt = alt || ""; return i; };
  const root = document.getElementById("team");

  root.append(el("p", "team-en", "Members"), el("h1", "team-title", "ふたりのこと"), el("p", "team-lead", "アイコンをタップすると、紹介がひらきます"));
  const faces = el("div", "faces");
  root.append(faces);
  const people = [];

  function show(id) {
    for (const p of people) {
      const on = p.id === id;
      p.button.setAttribute("aria-expanded", String(on));
      p.detail.hidden = !on;
    }
  }

  for (const m of list(site.members)) {
    const color = m.color === "yellow" ? "c-yellow" : "c-lavender";
    const button = el("button", `face ${color}`);
    button.type = "button";
    button.append(img(m.icon, ""), el("span", "face-en", m.en), el("span", "face-ja", m.name), el("span", "face-mbti", m.mbti));
    const person = el("div", "person");
    person.append(button);
    if (m.video) {                        // MBTIの下の動画ボタン
      const video = linkBox({ url: m.video }, `type-video ${color}`);
      video.append(el("span", "", `▶ ${m.mbti}の動画`));
      person.append(video);
    }
    faces.append(person);

    const detail = el("section", `detail glass ${color}`);
    detail.id = `detail-${m.id}`;
    detail.hidden = true;
    button.setAttribute("aria-controls", detail.id);

    const photo = el("div", "photo");
    const waiting = () => photo.replaceChildren(el("span", "", "写真は準備中 ✦"));
    if (m.photo) {
      const i = img(m.photo, `${m.name}の写真`);
      i.addEventListener("error", waiting, { once: true });
      photo.append(i);
    } else waiting();

    const tags = el("div", "tags");
    for (const t of [m.mbti, ...list(m.tags)]) tags.append(el("span", "tag-chip", `# ${t}`));
    const title = el("h2", "d-name");
    title.append(el("span", "d-en", m.en.toUpperCase()), el("span", "", m.name));
    detail.append(photo, title, tags);
    if (m.catchcopy) detail.append(el("p", "d-catch", `「${m.catchcopy}」`));
    if (m.comment) detail.append(el("p", "d-comment", m.comment));
    if (list(m.facts).length) {
      const dl = el("dl", "d-facts");
      for (const [k, v] of m.facts) dl.append(el("dt", "", k), el("dd", "", v));
      detail.append(dl);
    }
    if (m.other) {
      const box = el("div", "d-other");
      box.append(el("span", "d-label", "他己紹介"), el("span", "d-from", m.other.from), el("p", "", m.other.text));
      detail.append(box);
    }
    const sns = el("div", "d-sns");
    const page = (site.pages || {})[m.id];
    if (page) {
      const pg = linkBox({ url: page }, "chip pagelink");
      pg.append(icon("star"), el("span", "chip-title", "個人ページ"), el("span", "go", "→"));
      sns.append(pg);
    }
    for (const item of list(site[m.sns])) {
      const a = linkBox(item, "chip");
      a.append(icon(item.icon), el("span", "chip-title", item.title));
      sns.append(a);
    }
    detail.append(sns);
    root.append(detail);

    people.push({ id: m.id, button, detail });
    button.addEventListener("click", () => {
      const open = detail.hidden;
      show(open ? m.id : null);
      if (open) detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  root.append(el("p", "match glass", "ふたりとも「IXTP」。ちがいは N と S だけ ✦"));
  document.getElementById("footer").textContent = "© ほぐし水";
  show(location.hash.slice(1));   // トップのアイコンから来たときは、その人を開いた状態にする
})();
