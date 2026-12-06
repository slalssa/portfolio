/* ============================================================
   Скрипты сайта-портфолио
   1) мобильное меню
   2) плавная прокрутка (fallback для старых браузеров)
   3) валидация формы обратной связи
   4) актуальный год в подвале
   ============================================================ */

(function () {
  'use strict';

  /* ------------------------------------------------ мобильное меню --- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function closeMenu() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var opened = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(opened));
      burger.setAttribute('aria-label', opened ? 'Закрыть меню' : 'Открыть меню');
    });

    /* закрываем меню после выбора пункта */
    nav.addEventListener('click', function (event) {
      if (event.target.classList.contains('nav__link')) {
        closeMenu();
      }
    });

    /* закрываем по Esc */
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------- плавная прокрутка ----- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;

      var target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();

      var headerHeight = document.querySelector('.header').offsetHeight || 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;

      window.scrollTo({
        top: top,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });

      /* обновляем адресную строку без рывка страницы */
      if (history.replaceState) {
        history.replaceState(null, '', id);
      }
    });
  });

  /* ------------------------------------------ валидация формы -------- */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  var rules = {
    name: {
      test: function (value) { return value.trim().length >= 2; },
      message: 'Укажите имя — минимум 2 символа.'
    },
    email: {
      test: function (value) {
        var at = value.indexOf('@');
        return at > 0 && at < value.length - 1 && value.trim().length >= 5;
      },
      message: 'Введите корректный email: он должен содержать символ @.'
    },
    message: {
      test: function (value) { return value.trim().length >= 10; },
      message: 'Расскажите о задаче подробнее — минимум 10 символов.'
    }
  };

  function validateField(id) {
    var input = document.getElementById(id);
    var error = document.getElementById(id + '-error');
    var field = input.closest('.field');
    var value = input.value;

    if (rules[id].test(value)) {
      field.classList.remove('field--invalid');
      error.textContent = '';
      return true;
    }

    field.classList.add('field--invalid');
    error.textContent = rules[id].message;
    return false;
  }

  if (form) {
    ['name', 'email', 'message'].forEach(function (id) {
      var input = document.getElementById(id);
      input.addEventListener('blur', function () { validateField(id); });
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('field--invalid')) {
          validateField(id);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var valid = ['name', 'email', 'message'].map(validateField).every(Boolean);

      if (!valid) {
        status.textContent = 'Проверьте выделенные поля.';
        status.style.color = '#e4003a';
        var firstInvalid = form.querySelector('.field--invalid .field__input');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* В учебной версии данные не отправляются на сервер:
         здесь подключается fetch() к API или почтовый сервис. */
      status.textContent = 'Спасибо! Сообщение проверено и готово к отправке.';
      status.style.color = '#1a7f4b';
      form.reset();
    });
  }

  /* ------------------------------------------------ год в подвале ---- */
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
