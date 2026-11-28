(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // Бургер-меню
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  });
  $$('#nav a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  // Вкладки «О компании»
  $$('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b); });
      $$('.panel').forEach(function (p) { p.hidden = p.dataset.p !== b.dataset.t; });
    });
  });

  // Мастер расчёта стоимости
  var services = ['Шиномонтаж', 'Ремонт порезов и дисков', 'Тормоза', 'ГУР', 'Дизельный двигатель', 'Плановое ТО'];
  var chosen = '', opts = $('#opts');
  services.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = s; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { pick(s); });
    opts.appendChild(b);
  });
  function pick(s) {
    chosen = s;
    $$('button', opts).forEach(function (b) { b.setAttribute('aria-pressed', b.textContent === s); });
  }
  function step(n) { $$('.step').forEach(function (e) { e.hidden = e.dataset.st !== String(n); }); }
  $('#next').addEventListener('click', function () { if (!chosen) pick(services[0]); step(2); });
  $('#back').addEventListener('click', function () { step(1); });
  $('#wiz').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('#werr');
    if (!$('#wn').value.trim() || $('#wt').value.replace(/\D/g, '').length < 10) { err.textContent = 'Введите имя и номер телефона.'; return; }
    if (!$('#wc').checked) { err.textContent = 'Подтвердите согласие на обработку данных.'; return; }
    err.textContent = ''; step(3);
  });

  // Окно «Заказать звонок»
  var dlg = $('#dlg');
  $$('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.s) { pick(b.dataset.s); }
      if (dlg.showModal) { dlg.showModal(); } else { location.hash = 'contacts'; }
    });
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  $('#csend').addEventListener('click', function () {
    var err = $('#cerr');
    if (!$('#cn').value.trim() || $('#ct').value.replace(/\D/g, '').length < 10) { err.textContent = 'Введите имя и номер телефона.'; return; }
    err.textContent = '';
    $('#cb').innerHTML = '<button class="x" value="cancel" aria-label="Закрыть">×</button><h3>Спасибо!</h3><p class="sub">Это демо: заявка никуда не отправляется.</p>';
  });
})();
