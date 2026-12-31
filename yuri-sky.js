/* 背景の夕空:くすんだ青から淡いピンク。星・細い月・夕焼け雲を、開いたときに1回だけ描きます */
(() => {
  "use strict";
  const canvas = document.getElementById("dusk");
  if (!canvas) return;

  let seed;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // なめらかなノイズ(雲のもこもこ)
  const grid = [];
  seed = 11;
  for (let i = 0; i < 256 * 256; i++) grid.push(rnd());
  const smooth = (t) => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = smooth(x - xi), v = smooth(y - yi);
    const at = (a, b) => grid[((b & 255) << 8) | (a & 255)];
    const top = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * u;
    const bottom = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * u;
    return top + (bottom - top) * v;
  };
  const fbm = (x, y) => {
    let sum = 0, amp = 0.5;
    for (let i = 0; i < 6; i++) { sum += noise(x, y) * amp; x *= 2.03; y *= 2.03; amp *= 0.52; }
    return sum;
  };
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const mix = (a, b, t) => a.map((n, i) => n + (b[i] - n) * t);

  // 雲の帯:高さ(0=上, 1=下)、厚み、濃さ、上の色、下の色
  const BANDS = [
    { y: 0.615, h: 0.085, power: 1,    top: [150, 122, 168], bottom: [236, 154, 174] },
    { y: 0.53,  h: 0.018, power: 0.75, top: [178, 130, 170], bottom: [240, 160, 180] },
    { y: 0.77,  h: 0.04,  power: 0.5,  top: [224, 162, 182], bottom: [240, 176, 186] },
    { y: 0.855, h: 0.05,  power: 0.55, top: [222, 160, 180], bottom: [238, 180, 188] },
  ];

  function paintClouds(g, W, H) {
    const w = Math.min(W, 560), h = Math.round(w * H / W);   // 小さく描いて引きのばすと、ふんわりする
    const layer = document.createElement("canvas");
    layer.width = w; layer.height = h;
    const lg = layer.getContext("2d"), data = lg.createImageData(w, h);
    const unit = Math.max(W, H * 0.56) / W * 420 / w;        // PCでもスマホでも雲の大きさをそろえる
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const px = x * unit, py = y * unit;
        const n = fbm(px / 95 + 3, py / 30 + 7), edge = fbm(px / 55 + 40, py / 22);
        let alpha = 0, color = null;
        BANDS.forEach((b, i) => {
          const d = (y / h - b.y) / b.h + (edge - 0.5) * 1.5;
          const shape = clamp(1 - d * d);
          const a = clamp((shape * 0.95 + (n - 0.5) * 2.1 - 0.22) * 2.1) * clamp(shape * 2.5) * b.power;   // 帯の外には雲を出さない
          if (a > alpha) {
            alpha = a;
            color = mix(b.top, b.bottom, clamp((d + 1) / 2 + (fbm(px / 40 + i * 9, py / 18) - 0.5) * 1.6));
          }
        });
        if (color) data.data.set([color[0], color[1], color[2], alpha * 235], (y * w + x) * 4);
      }
    }
    lg.putImageData(data, 0, 0);
    g.imageSmoothingQuality = "high";
    g.drawImage(layer, 0, 0, W, H);
  }

  function paint() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const g = canvas.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sky = g.createLinearGradient(0, 0, 0, H);
    for (const [stop, color] of [[0, "#4d6a8d"], [0.14, "#49698f"], [0.3, "#6c86ab"], [0.46, "#95a6c5"], [0.56, "#aeb4cc"],
                                 [0.68, "#eccbd1"], [0.78, "#f4cfca"], [0.9, "#ebbfbf"], [1, "#e4b3b6"]]) sky.addColorStop(stop, color);
    g.fillStyle = sky; g.fillRect(0, 0, W, H);

    // 小さな星(上のほうだけ)
    seed = 29;
    const count = Math.round(W * H / 4200);
    for (let i = 0; i < count; i++) {
      const x = rnd() * W, y = (0.05 + rnd() * 0.43) * H, r = rnd() < 0.08 ? 1.4 : 0.4 + rnd() * 0.6;
      g.fillStyle = `rgba(255,255,255,${(0.3 + rnd() * 0.65) * (1 - y / H)*1.3})`;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }

    // 細い三日月
    const size = 64, moon = document.createElement("canvas");
    moon.width = moon.height = size;
    const m = moon.getContext("2d");
    m.fillStyle = "#fdfbf2"; m.beginPath(); m.arc(32, 32, 26, 0, Math.PI * 2); m.fill();
    m.globalCompositeOperation = "destination-out";
    m.beginPath(); m.arc(43, 24, 26, 0, Math.PI * 2); m.fill();
    g.save();
    g.shadowColor = "rgba(255,250,230,.9)"; g.shadowBlur = 16;
    g.drawImage(moon, W >= 900 ? W * 0.08 : W * 0.8, H * 0.075, 36, 36);
    g.restore();

    paintClouds(g, W, H);
  }

  paint();
  let width = canvas.clientWidth, timer;
  addEventListener("resize", () => {       // 横幅が変わったときだけ描き直す
    clearTimeout(timer);
    timer = setTimeout(() => { if (canvas.clientWidth !== width) { width = canvas.clientWidth; paint(); } }, 250);
  });
})();
