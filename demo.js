const examples = {
  orders: {
    title: 'Следите за сделкой',
    text: 'Откройте заказ, чтобы проверить оплату и узнать, какой товар ждёт покупатель.',
    link: 'Открыть заказы в боте',
    subject: 'Заказ № 1042', item: 'Подарочная карта · 1 шт.', label: 'Оплачено', number: '490 ₽',
    action: 'Показать детали', detail: 'Покупатель выбрал карту на 1 месяц. Следующий шаг — выдать товар и дождаться подтверждения.'
  },
  stock: {
    title: 'Проверяйте остатки',
    text: 'Смотрите, сколько единиц каждого товара осталось на складе. Заранее пополняйте запас для выдачи.',
    link: 'Открыть склад в боте',
    subject: 'Склад магазина', item: 'Подарочные карты · 2 вида', label: 'Доступно', number: '12 шт.',
    action: 'Разбить по товарам', detail: 'На 1 месяц — 9 шт.\nНа 3 месяца — 3 шт.'
  },
  ai: {
    title: 'Готовьте ответы с ИИ',
    text: 'Выберите чаты или товары, для которых нужна помощь. В режиме черновиков вы проверяете текст перед отправкой.',
    link: 'Открыть ИИ-продавца',
    subject: 'Вопрос покупателя', item: '«Есть карта сразу на три месяца?»', label: 'Режим', number: 'Черновики',
    action: 'Показать черновик', detail: '«Здравствуйте! Да, есть вариант на три месяца. Выберите его в карточке товара перед оплатой.»'
  },
  confirmed: {
    title: 'Считайте прибыль',
    text: 'Сверяйте продажи за выбранный период. Добавьте себестоимость и расходы, чтобы видеть, сколько осталось после комиссии.',
    link: 'Открыть отчёт в боте',
    subject: 'Итоги дня', item: 'Подтверждено 5 продаж на 2 450 ₽', label: 'Прибыль', number: '805 ₽',
    action: 'Показать расчёт', detail: 'Выручка 2 450 ₽\nСебестоимость −1 400 ₽\nКомиссия −245 ₽'
  }
};
const el = id => document.getElementById(id);
const tabs = document.querySelectorAll('[data-view]');
let chosen;
function expand(open) {
  el('show-detail').setAttribute('aria-expanded', String(open));
  el('detail').hidden = !open;
  el('show-detail').textContent = open ? 'Свернуть' : chosen.action;
}
function select(key) {
  chosen = examples[key];
  tabs.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.view===key)));
  el('view-name').textContent = chosen.title;
  el('view-text').textContent = chosen.text;
  el('view-link').href = 'https://t.me/LumoveyBot?start='+key;
  el('view-link').textContent = chosen.link;
  for (const id of ['subject','item','label','number','detail']) el(id).textContent = chosen[id];
  expand(false);
}
tabs.forEach(b=>b.addEventListener('click',()=>select(b.dataset.view)));
el('show-detail').addEventListener('click',()=>expand(el('detail').hidden));
select('orders');
function revealDesktopHelp() {
  if(location.hash==='#desktop')document.getElementById('desktop').open=true;
}
window.addEventListener('hashchange',revealDesktopHelp);
document.querySelector('a[href="#desktop"]').addEventListener('click',()=>{
  document.getElementById('desktop').open=true;
});
revealDesktopHelp();
