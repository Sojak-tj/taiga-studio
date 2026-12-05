/* Генератор лендингов: форма → живой предпросмотр → скачивание HTML. */
(function () {
  var COLORS = ['#c2410c', '#1f6feb', '#0f9d58', '#7c3aed', '#111316', '#0f6f74', '#d9432f'];
  var NICHE = {
    service: { hero: 'Что предлагаем', cta: 'Оставить заявку', items: 'Услуги', prices: 'Стоимость' },
    place:   { hero: 'Приходите к нам', cta: 'Забронировать столик', items: 'Что у нас есть', prices: 'Меню' },
    product: { hero: 'Каталог', cta: 'Сделать заказ', items: 'Товары', prices: 'Цены' },
    course:  { hero: 'Программа обучения', cta: 'Записаться на курс', items: 'Модули', prices: 'Стоимость' }
  };

  var el = {
    name: document.getElementById('g-name'),
    tag: document.getElementById('g-tag'),
    niche: document.getElementById('g-niche'),
    list: document.getElementById('g-list'),
    contact: document.getElementById('g-contact'),
    city: document.getElementById('g-city'),
    swatches: document.getElementById('swatches'),
    frame: document.getElementById('g-frame'),
    download: document.getElementById('g-download'),
    copy: document.getElementById('g-copy')
  };
  var accent = COLORS[0];

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function items() {
    return el.list.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 9);
  }

  function buildHtml() {
    var cfg = NICHE[el.niche.value] || NICHE.service;
    var name = el.name.value.trim() || 'Ваш бизнес';
    var tag = el.tag.value.trim() || 'Коротко о главном';
    var contact = el.contact.value.trim() || '+7 (900) 000-00-00';
    var city = el.city.value.trim() || '';
    var list = items();
    var cards = list.map(function (t) {
      return '<article class="card"><h3>' + esc(t) + '</h3><p>Короткое описание услуги: что входит, сроки и цена. Замените текст на свой.</p></article>';
    }).join('');
    var priceRows = list.slice(0, 4).map(function (t, i) {
      return '<div class="row"><span>' + esc(t) + '</span><b>' + (1500 * (i + 1) * 10).toLocaleString('ru-RU') + ' ₽</b></div>';
    }).join('');

    return '<!DOCTYPE html>\n<html lang="ru"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<title>' + esc(name) + '</title><style>' +
      '*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#111316;background:#f7f6f3;line-height:1.6}' +
      '.wrap{max-width:1080px;margin-inline:auto;padding-inline:24px}header{background:#fff;border-bottom:1px solid #e5e2db;position:sticky;top:0;z-index:5}' +
      'header .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}.logo{font-weight:800;letter-spacing:-.02em;font-size:19px}' +
      'nav a{color:#6a7079;text-decoration:none;font-size:15px;margin-left:20px}.btn{display:inline-block;background:' + accent + ';color:#fff;padding:14px 24px;border-radius:999px;text-decoration:none;font-weight:650}' +
      '.hero{padding:72px 0}.hero h1{font-size:clamp(30px,5vw,52px);line-height:1.08;letter-spacing:-.03em;margin:0 0 16px;max-width:16ch}' +
      '.hero p{max-width:56ch;color:#6a7079;font-size:18px;margin:0 0 28px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;padding-bottom:72px}' +
      '.card{background:#fff;border:1px solid #e5e2db;border-radius:14px;padding:22px}.card h3{margin:0 0 8px;font-size:18px;letter-spacing:-.01em}.card p{margin:0;color:#6a7079;font-size:15px}' +
      '.prices{background:#fff;border-top:1px solid #e5e2db;padding:56px 0}.prices .row{display:flex;justify-content:space-between;padding:14px 0;border-bottom:1px dashed #e5e2db}' +
      '.cta{padding:56px 0}.cta .box{background:#111316;color:#fff;border-radius:20px;padding:40px;display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;align-items:center}' +
      'footer{padding:36px 0;color:#6a7079;font-size:14px;border-top:1px solid #e5e2db}' +
      '@media(max-width:640px){.hero{padding:44px 0}nav a{display:none}.cta .box{padding:26px}}' +
      '</style></head><body>' +
      '<header><div class="wrap"><div class="logo">' + esc(name) + '</div><nav>' +
      '<a href="#items">' + esc(cfg.items) + '</a><a href="#prices">' + esc(cfg.prices) + '</a><a href="#cta">Контакты</a></nav>' +
      '<a class="btn" href="#cta">' + esc(cfg.cta) + '</a></div></header>' +
      '<section class="hero"><div class="wrap"><h1>' + esc(tag) + '</h1>' +
      '<p>' + esc(name) + (city ? ' — ' + esc(city) : '') + '. Здесь одно предложение услуги: что вы получаете и почему это стоит денег. Замените текст на свой.</p>' +
      '<a class="btn" href="#cta">' + esc(cfg.cta) + '</a></div></section>' +
      '<section id="items" class="wrap"><div class="grid">' + (cards || '<article class="card"><h3>Пункт 1</h3><p>Описание услуги.</p></article>') + '</div></section>' +
      '<section id="prices" class="prices"><div class="wrap"><h2>' + esc(cfg.prices) + '</h2>' + (priceRows || '<div class="row"><span>Услуга</span><b>0 ₽</b></div>') + '</div></section>' +
      '<section id="cta" class="cta"><div class="wrap"><div class="box"><div><h2>' + esc(cfg.cta) + '</h2>' +
      '<p style="color:#c9c6bf;margin:8px 0 0">' + esc(contact) + (city ? ', ' + esc(city) : '') + '</p></div>' +
      '<a class="btn" href="#">' + esc(contact) + '</a></div></div></section>' +
      '<footer><div class="wrap">' + esc(name) + ' · ' + (city ? esc(city) : '') + ' · ' + esc(contact) + '</div></footer>' +
      '</body></html>';
  }

  function render() {
    var html = buildHtml();
    el.frame.srcdoc = html;
    return html;
  }

  // палитра
  COLORS.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.style.background = c;
    b.setAttribute('aria-label', 'Цвет ' + c);
    if (i === 0) b.classList.add('on');
    b.addEventListener('click', function () {
      accent = c;
      el.swatches.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      render();
    });
    el.swatches.appendChild(b);
  });

  ['name', 'tag', 'niche', 'list', 'contact', 'city'].forEach(function (k) {
    el[k].addEventListener('input', render);
    el[k].addEventListener('change', render);
  });

  el.download.addEventListener('click', function () {
    var html = buildHtml();
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (el.name.value.trim() || 'landing').replace(/[^a-zA-Zа-яА-Я0-9]+/g, '-').toLowerCase() + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  el.copy.addEventListener('click', function () {
    var html = buildHtml();
    var done = function () {
      el.copy.textContent = 'Код скопирован';
      setTimeout(function () { el.copy.textContent = 'Копировать код'; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(html).then(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = html;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    }
  });

  render();
})();
