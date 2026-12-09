// Меню в шапке и цели аналитики. Счётчик Метрики подключается в шапке страницы; пока его нет — цели молчат.
(function () {
  const btn = document.getElementById('menu-btn'), menu = document.getElementById('menu');
  if (btn && menu) {
    const set = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', e => { e.stopPropagation(); set(menu.hidden); });
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
  }
  // Цели: заявка, клик по телефону, переход в мессенджер или соцсеть
  const goal = name => { if (window.ym && window.YM_ID) ym(window.YM_ID, 'reachGoal', name); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href');
    if (h.startsWith('tel:')) goal('phone'); else if (h.includes('t.me/')) goal('telegram'); else if (h.includes('instagram.com')) goal('instagram');
  });
  document.addEventListener('submit', e => { if (e.target.closest('form[data-proto], form[data-lead]')) goal('lead'); });
})();
// Шапка главной: прозрачная над первым экраном, с подложкой после начала прокрутки
(function () {
  const t = document.querySelector('.top--over'); if (!t) return;
  const bar = t.querySelector('.top__prog i');
  const f = () => { t.classList.toggle('is-solid', scrollY > 30);
    if (bar) bar.style.transform = 'scaleX(' + Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4) + ')'; };
  addEventListener('resize', f); addEventListener('scroll', f, { passive: true }); f();
})();
