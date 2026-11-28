(function () {
  // Фильтр работ
  var btns = [].slice.call(document.querySelectorAll('.filters button'));
  var items = [].slice.call(document.querySelectorAll('#grid li'));
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.toggle('on', x === b); });
      items.forEach(function (li) { li.hidden = b.dataset.f !== 'all' && li.dataset.c !== b.dataset.f; });
    });
  });

  // Форма заявки (демо: ничего не отправляется)
  var f = document.getElementById('f');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = document.getElementById('fe'), ok = document.getElementById('fo');
    ok.hidden = true;
    if (!document.getElementById('fn').value.trim() || document.getElementById('ft').value.replace(/\D/g, '').length < 10) {
      err.textContent = 'Введите имя и номер телефона.'; return;
    }
    if (!document.getElementById('fc').checked) { err.textContent = 'Подтвердите согласие на обработку данных.'; return; }
    err.textContent = ''; ok.hidden = false; f.reset();
  });
})();
