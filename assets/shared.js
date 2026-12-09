// Общие данные и поведение прототипа. Цены — с карточки Андрея от 02.12.2026: за полотно,
// без фурнитуры, доставки и монтажа; коробка при покупке полотна в подарок. Нестандартный размер +20 %.
const V = { 700: 54000, 800: 56000, 900: 59000 };
const MODELS = {
  horizontal: { name: 'Горизонтальная дверь из кело', layout: 'Горизонтальная', p: { 700: 47000, 800: 49000, 900: 51000 }, use: ['inner', 'bath'], img: 'prev-horizontal.webp',
    note: 'Горизонтальная раскладка', text: 'Семь широких досок поперёк полотна. Горизонтальная раскладка подчёркивает природный рисунок кело и ширину двери. Подходит для срубов, бань и загородных домов.' },
  'vertical-gap': { name: 'Вертикальная дверь из кело', layout: 'Вертикальная', p: V, use: ['inner', 'bath'], img: 'prev-vertical-gap.webp',
    note: 'Вертикальная раскладка', text: 'Три широкие доски во всю высоту полотна. Вертикальная раскладка подчёркивает высоту двери, а рисунок каждой доски читается целиком — от порога до верха.' },
  'vertical-dense': { name: 'KELO Vertical Dense', layout: 'Вертикальная', p: V, use: ['inner'], img: 'prev-vertical-dense.webp',
    note: 'Плотная вертикальная', text: 'Плотная вертикальная раскладка создаёт цельную, архитектурную композицию. Решение для лаконичных интерьеров и пространств, где дверь становится заметным элементом отделки.' },
  combined: { name: 'Комбинированная дверь из кело', layout: 'Комбинированная', p: { 700: 70000, 800: 70000, 900: 70000 }, use: ['inner'], img: null,
    note: 'Две раскладки в одном полотне', text: 'Две длинные доски по бокам и короткие горизонтальные между ними. В одном полотне сочетаются оба направления рисунка кело.' },
  'glass-kelo': { name: 'Стеклянная дверь в раме из кело', layout: 'Со стеклом', p: { 700: 75000, 800: 75000, 900: 75000 }, use: ['bath'], img: null,
    note: 'Стеклопакет в раме из кело', text: 'Стеклопакет в раме из кело: длинные доски по бокам, горизонтальные сверху и снизу. Для саун, бань и комнат, где нужен свет.' },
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
