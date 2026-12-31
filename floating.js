/* 水面に浮かぶ花。シャボン玉のように、ゆっくり下から上へ流れます(images/petal00.png 〜) */
(() => {
  "use strict";
  const canvas = document.getElementById("petals");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;   // 「視差効果を減らす」の人には止めて表示
  const COUNT = 19;                       // 花の画像の数

  const pictures = Array.from({ length: COUNT }, (_, i) => {
    const art = { image: new Image(), shadow: null };
    art.image.onload = () => {
      // 水底に落ちる影(花の形を青灰色にぬって、少しぼかす)
      const s = document.createElement("canvas");
      s.width = Math.ceil(art.image.width / 7); s.height = Math.ceil(art.image.height / 7);
      const g = s.getContext("2d");
      g.drawImage(art.image, 0, 0, s.width, s.height);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = "#5d8494"; g.fillRect(0, 0, s.width, s.height);
      art.shadow = s;
      if (still) draw(0);
    };
    art.image.src = `images/petal${String(i).padStart(2, "0")}.png`;
    return art;
  });

  const rand = (a, b) => a + Math.random() * (b - a);
  let w = 0, h = 0, flowers = [];

  function resize() {
    const nw = canvas.clientWidth, nh = canvas.clientHeight;
    const keep = nw === w && flowers.length;        // スマホのバー開閉では配置を変えない
    w = nw; h = nh;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!keep) {
      const n = Math.round(Math.min(Math.max((w * h) / 20000, 14), 40));
      const size = w < 600 ? 1 : w < 1000 ? 1.2 : 1.35;
      flowers = Array.from({ length: n }, (_, i) => {
        // 文字のじゃまにならないよう、多くは左右の端に寄せる
        const side = i % 2 ? rand(0, .24) : rand(.76, 1);
        return {
          x: i % 4 === 3 ? rand(.2, .8) : side,
          y: (i + rand(0, .8)) / n,
          size: rand(28, 46) * size, art: pictures[i % COUNT],
          turn: rand(0, 6.3), spin: rand(-.12, .12), speed: rand(7, 17), phase: rand(0, 6.3),
        };
      });
    }
    if (still) draw(0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingQuality = "high";
    const span = h + 160;
    for (const f of flowers) {
      const image = f.art.image;
      if (!image.complete || !image.naturalWidth) continue;
      const y = ((f.y * span - f.speed * t) % span + span) % span - 80;
      const x = f.x * w + Math.sin(t * .35 + f.phase) * 16;
      const bob = 1 + Math.sin(t * 1.3 + f.phase) * .025;      // 水にゆられる
      const width = f.size * bob, height = width * image.naturalHeight / image.naturalWidth;
      const turn = f.turn + f.spin * t;

      if (f.art.shadow) {
        ctx.save(); ctx.translate(x + f.size * .42, y + f.size * .7); ctx.rotate(turn); ctx.globalAlpha = .26;
        ctx.drawImage(f.art.shadow, -width / 2, -height / 2, width, height); ctx.restore();
      }

      ctx.save(); ctx.translate(x, y); ctx.rotate(turn);
      ctx.drawImage(image, -width / 2, -height / 2, width, height); ctx.restore();
    }
  }

  window.addEventListener("resize", resize);
  resize();
  if (still) return;
  let last = 0, clock = 0;
  const loop = (now) => {
    requestAnimationFrame(loop);
    if (now - last < 32) return;             // 約30コマ/秒で電池を節約
    clock += Math.min((now - last) / 1000, .1); last = now;
    draw(clock);
  };
  requestAnimationFrame(loop);
})();
