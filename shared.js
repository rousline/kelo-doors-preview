// Общие данные и поведение прототипа. Цены — с карточки Андрея от 02.12.2026: за полотно,
// без фурнитуры, доставки и монтажа; коробка при покупке полотна в подарок. Нестандартный размер +20 %.
const V = { 700: 54000, 800: 56000, 900: 59000 };
const MODELS = {
  horizontal: { name: 'KELO Horizontal', layout: 'Горизонтальная', p: { 700: 47000, 800: 49000, 900: 51000 }, use: ['inner', 'bath'], img: 'prev-horizontal.webp',
    note: 'Горизонтальная раскладка', text: 'Классическая горизонтальная раскладка подчёркивает природный рисунок кело и визуальную ширину полотна. Подходит для срубов, бань и современных загородных интерьеров.' },
  'vertical-gap': { name: 'KELO Vertical Gap', layout: 'Вертикальная', p: V, use: ['inner', 'bath'], img: 'prev-vertical-gap.webp',
    note: 'Вертикальная с зазорами', text: 'Вертикальная раскладка с выразительными промежутками создаёт строгий ритм и подчёркивает высоту двери. Натуральная поверхность каждой доски сохраняет индивидуальность изделия.' },
  'vertical-dense': { name: 'KELO Vertical Dense', layout: 'Вертикальная', p: V, use: ['inner'], img: 'prev-vertical-dense.webp',
    note: 'Плотная вертикальная', text: 'Плотная вертикальная раскладка создаёт цельную, архитектурную композицию. Решение для лаконичных интерьеров и пространств, где дверь становится заметным элементом отделки.' },
  combined: { name: 'Комбинированная', layout: 'Комбинированная', p: { 700: 70000, 800: 70000, 900: 70000 }, use: ['inner'], img: null,
    note: 'Горизонтальные и вертикальные вставки', text: 'Горизонтальные и вертикальные вставки в одном полотне: сочетание направлений рисунка и ширины досок.' },
  'glass-kelo': { name: 'Стеклянная в раме из кело', layout: 'Со стеклом', p: { 700: 75000, 800: 75000, 900: 75000 }, use: ['bath'], img: null,
    note: 'Стекло с окантовкой из кело', text: 'Стеклянное полотно в раме из кело — для саун, бань и интерьеров, где нужен свет.' },
  glass: { name: 'Со стеклом', layout: 'Со стеклом', p: null, use: ['entrance'], img: 'prev-glass.webp', note: 'Остекление в раскладке', text: 'Дверь со стеклом и живым краем. Рассчитывается индивидуально.' },
  sliding: { name: 'Откатная', layout: 'Вертикальная', p: null, use: ['inner'], img: 'prev-sliding.webp', note: 'На подвесном рельсе', text: 'Откатная дверь на подвесном рельсе. Рассчитывается индивидуально.' },
  entrance: { name: 'Входная', layout: 'Горизонтальная', p: null, use: ['entrance'], img: 'prev-entrance.webp', note: 'Утепление по согласованию', text: 'Входное исполнение с утеплением требует отдельного технического согласования.' },
};
const rub = n => n.toLocaleString('ru-RU').replace(/ |\s/g, ' ') + ' ₽';
const priceOf = (id, w) => MODELS[id].p ? MODELS[id].p[w] : null;
const priceFrom = id => MODELS[id].p ? 'от ' + rub(priceOf(id, 700)) : 'Цена по запросу';

// Нижняя панель на телефоне: одна кнопка, как и везде на сайте (замечание Андрея 02.12.2026:
// не плодить «рассчитать / заказать / написать» — действие одно, оставить телефон).
if (document.querySelector('.top__in') && document.querySelector('form[data-proto]')) {
  const target = document.getElementById('calc') ? '#calc' : '#ask';
  document.body.insertAdjacentHTML('beforeend', `<nav class="dock" style="grid-template-columns: 1fr" aria-label="Быстрые действия">
    <a class="btn" href="${target}">Оставить заявку</a></nav>`);
}

// Форма: в прототипе ничего не отправляется
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-proto]');
  if (!f) return;
  e.preventDefault();
  let box = f.querySelector('.form__done');
  if (!box) { box = document.createElement('p'); box.className = 'form__done full'; box.setAttribute('role', 'status'); f.append(box); }
  box.textContent = 'Спасибо, заявка принята — свяжемся с вами в рабочее время. (В прототипе она никуда не отправляется.)';
});
