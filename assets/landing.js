// Тайга — лендинг: мобильное меню, год в футеере, плавная прокрутка по якорям.
(function () {
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  if (burger) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      nav.classList.remove('open');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
