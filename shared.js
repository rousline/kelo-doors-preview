// Общие данные и поведение прототипа. Цены — из брифа от 08.10.2026 (полотно + коробка), требуют подтверждения.
const BASE = { 700: 47000, 800: 49000, 900: 51000 };
const MODELS = {
  horizontal: { name: 'KELO Horizontal', layout: 'Горизонтальная', k: 1, use: ['inner', 'bath'], img: 'prev-horizontal.webp',
    note: 'Горизонтальная раскладка', text: 'Классическая горизонтальная раскладка подчёркивает природный рисунок кело и визуальную ширину полотна. Подходит для срубов, бань и современных загородных интерьеров.' },
  'vertical-gap': { name: 'KELO Vertical Gap', layout: 'Вертикальная', k: 1.075, use: ['inner', 'bath'], img: 'prev-vertical-gap.webp',
    note: 'Вертикальная с зазорами', text: 'Вертикальная раскладка с выразительными промежутками создаёт строгий ритм и подчёркивает высоту двери. Натуральная поверхность каждой доски сохраняет индивидуальность изделия.' },
  'vertical-dense': { name: 'KELO Vertical Dense', layout: 'Вертикальная', k: 1.15, use: ['inner'], img: 'prev-vertical-dense.webp',
    note: 'Плотная вертикальная', text: 'Плотная вертикальная раскладка создаёт цельную, архитектурную композицию. Решение для лаконичных интерьеров и пространств, где дверь становится заметным элементом отделки.' },
  glass: { name: 'Со стеклом', layout: 'Со стеклом', k: null, use: ['entrance'], img: 'prev-glass.webp', note: 'Остекление в раскладке', text: 'Дверь со стеклом и живым краем. Рассчитывается индивидуально.' },
  sliding: { name: 'Откатная', layout: 'Вертикальная', k: null, use: ['inner'], img: 'prev-sliding.webp', note: 'На подвесном рельсе', text: 'Откатная дверь на подвесном рельсе. Рассчитывается индивидуально.' },
  entrance: { name: 'Входная', layout: 'Горизонтальная', k: null, use: ['entrance'], img: 'prev-entrance.webp', note: 'Утепление по согласованию', text: 'Входное исполнение с утеплением требует отдельного технического согласования.' },
};
const rub = n => n.toLocaleString('ru-RU').replace(/ |\s/g, ' ') + ' ₽';
const priceOf = (id, w) => MODELS[id].k ? Math.round(BASE[w] * MODELS[id].k) : null;
const priceFrom = id => MODELS[id].k ? 'от ' + rub(priceOf(id, 700)) : 'Цена по запросу';

// Нижняя панель на телефоне: расчёт всегда под пальцем.
// Вторая кнопка «Написать» вернётся, когда будет ссылка на мессенджер мастерской (Telegram или MAX):
// пока её нет, обе кнопки вели бы в одну и ту же форму.
if (document.querySelector('.top__in') && document.querySelector('form[data-proto]')) {
  const target = document.getElementById('calc') ? '#calc' : '#ask';
  document.body.insertAdjacentHTML('beforeend', `<nav class="dock" style="grid-template-columns: 1fr" aria-label="Быстрые действия">
    <a class="btn" href="${target}">Рассчитать дверь</a></nav>`);
}

// Форма: в прототипе ничего не отправляется
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-proto]');
  if (!f) return;
  e.preventDefault();
  let box = f.querySelector('.form__done');
  if (!box) { box = document.createElement('p'); box.className = 'form__done full'; box.setAttribute('role', 'status'); f.append(box); }
  box.textContent = 'Заявка заполнена верно. В прототипе она никуда не отправляется — на сайте уйдёт на почту и в мессенджер мастерской.';
});
