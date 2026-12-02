// Сборка двери при прокрутке. Размеры — со слов Андрея (голосовое 02.12.2026):
// каркас из сосны 90 × 40 мм, кело 20 мм с двух сторон, полотно 800 × 2000 × 80 мм,
// бруски каркаса стоят под зазорами между досками, коробка 100 × 50 мм.
(function () {
  const sec = document.getElementById('build'), svg = document.getElementById('asm-svg');
  if (!sec || !svg) return;
  const S = 0.25, DX = 0.2, DY = 0.125;            // масштаб мм → единицы рисунка; сдвиг на 1 мм глубины
  const W = 800, H = 2000, GAP = 22, N = 7, EDGE = 25;
  const PH = (H - 2 * EDGE - (N - 1) * GAP) / N;     // высота одной доски кело
  const X = (x, z) => (x * S + z * DX).toFixed(1), Y = (y, z) => (y * S - z * DY).toFixed(1);
  const pt = (x, y, z) => X(x, z) + ',' + Y(y, z);
  // Брусок: лицевая, верхняя и правая грани
  function bar(cls, x, y, w, h, z0, z1, faces = 'ftr') {
    let s = '';
    if (faces.includes('t')) s += `<polygon class="${cls} asm-top" points="${pt(x, y, z0)} ${pt(x + w, y, z0)} ${pt(x + w, y, z1)} ${pt(x, y, z1)}"/>`;
    if (faces.includes('r')) s += `<polygon class="${cls} asm-side" points="${pt(x + w, y, z0)} ${pt(x + w, y, z1)} ${pt(x + w, y + h, z1)} ${pt(x + w, y + h, z0)}"/>`;
    if (faces.includes('f')) s += `<polygon class="${cls}" points="${pt(x, y, z0)} ${pt(x + w, y, z0)} ${pt(x + w, y + h, z0)} ${pt(x, y + h, z0)}"/>`;
    return s;
  }
  const parts = [];                                   // {el, kind, i}
  const add = (kind, i, html) => parts.push({ kind, i, html });
  const plankY = j => EDGE + j * (PH + GAP);
  const kelo = (j, tone, z0, z1) => bar('asm-kelo ' + tone, EDGE, plankY(j), W - 2 * EDGE, PH, z0, z1)
    + bar('asm-sap', EDGE, plankY(j), W - 2 * EDGE, 16 + (j * 7) % 12, z0, z1, 'f') + bar('asm-sap', EDGE, plankY(j) + PH - 12 - (j * 5) % 10, W - 2 * EDGE, 12 + (j * 5) % 10, z0, z1, 'f');
  const tones = ['k1', 'k2', 'k3', 'k2', 'k1', 'k3', 'k2'];
  // Дальняя сторона: доски кело
  for (let j = 0; j < N; j++) add('back', j, kelo(j, tones[(j + 3) % 7], 60, 80));
  // Каркас: бруски под зазорами, сверху и снизу; затем стойки
  const railY = [0]; for (let j = 0; j < N - 1; j++) railY.push(plankY(j) + PH + GAP / 2 - 45); railY.push(H - 90);
  add('stile', 0, bar('asm-pine', 0, 0, 90, H, 20, 60));
  railY.forEach((y, i) => add('rail', i, bar('asm-pine', 90, y, W - 180, 90, 20, 60)));
  add('stile', 1, bar('asm-pine', W - 90, 0, 90, H, 20, 60));
  // Утеплитель в ячейках
  for (let i = 0; i < railY.length - 1; i++) add('fill', i, bar('asm-fill', 90, railY[i] + 90, W - 180, railY[i + 1] - railY[i] - 90, 24, 56, 'f'));
  // Ближняя сторона: доски кело
  for (let j = 0; j < N; j++) add('front', j, kelo(j, tones[j], 0, 20));
  // Коробка
  add('box', 0, bar('asm-pine', -50, -50, 50, H + 50, -10, 90, 'ft') + bar('asm-pine', W, -50, 50, H + 50, -10, 90) + bar('asm-pine', 0, -50, W, 50, -10, 90, 'ft'));
  svg.innerHTML = parts.map((p, n) => `<g data-n="${n}">${p.html}</g>`).join('');
  parts.forEach((p, n) => p.el = svg.children[n]);

  const cl = v => Math.max(0, Math.min(1, v)), ease = t => t * t * (3 - 2 * t);
  const seg = (p, a, b) => ease(cl((p - a) / (b - a)));
  const FAR = 620;                                    // на сколько мм «отлетает» слой
  function put(el, t, x, y, z) {                      // t — готовность 0…1, сдвиги в мм
    el.setAttribute('transform', `translate(${X(x * (1 - t), z * (1 - t))} ${Y(y * (1 - t), z * (1 - t))})`);
    el.setAttribute('opacity', t.toFixed(3));
  }
  function render(p) {
    for (const { el, kind, i } of parts) {
      if (kind === 'stile') put(el, seg(p, 0 + i * .03, .08 + i * .03), 0, i ? 260 : -260, 0);
      else if (kind === 'rail') put(el, seg(p, .06 + i * .012, .13 + i * .012), 420, 0, 0);
      else if (kind === 'back') put(el, seg(p, .24 + i * .02, .33 + i * .02), 0, 0, FAR);
      else if (kind === 'fill') put(el, seg(p, .47 + i * .012, .55 + i * .012), 0, 0, -FAR * .6);
      else if (kind === 'front') put(el, seg(p, .64 + i * .02, .73 + i * .02), 0, 0, -FAR);
      else put(el, seg(p, .88, .97), 0, 0, -FAR * .35);
    }
  }
  // Разобранный вид — когда движение отключено в настройках или страница без прокрутки
  function exploded() {
    for (const { el, kind } of parts) {
      const z = kind === 'back' ? 480 : kind === 'front' ? -480 : kind === 'fill' ? -220 : 0;
      el.setAttribute('transform', `translate(${X(0, z)} ${Y(0, z)})`);
      el.setAttribute('opacity', kind === 'box' ? 0 : 1);
    }
  }
  const steps = [...sec.querySelectorAll('.asm__steps li')], marks = [0, .22, .46, .63, .87];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { exploded(); return; }
  sec.classList.add('asm--live');
  let last = -1, ticking = false;
  function frame() {
    ticking = false;
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    const p = span > 0 ? cl(-r.top / span) : 1;
    render(p);
    let k = 0; marks.forEach((m, i) => { if (p >= m) k = i; });
    if (k !== last) { steps.forEach((s, i) => s.classList.toggle('is-on', i === k)); last = k; }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', frame);
  frame();
})();
