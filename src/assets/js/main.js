//Swiper Card
document.addEventListener('DOMContentLoaded', () => {
const Thumbs = new Swiper('[data-slider="thumbs-swiper"]', {
    direction: 'horizontal',
    loop: true,
    slidesPerView: 5,
    spaceBetween: 10,
    freeMode: true,
    watchSlidesProgress: true,
    grabCursor: true,
    breakpoints: {
      1360: {
        direction: 'vertical',
      },
    },
  });
  
  const Gallery = new Swiper('[data-slider="tovar-swiper"]', {
    loop: true,
    grabCursor: true,
    spaceBetween: 50,
    slidesPerView: 1,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    thumbs: {
      swiper: Thumbs,
    },
});
});
//Lightgallery
lightGallery(document.getElementById('gallery'), {
  plugins: [lgThumbnail],
  speed: 500,
  download: false,
  closable: true,
  escKey: true,
  swipeThreshold: 50,
  enableSwipe: true,
  enableDrag: true,
  showCloseIcon: true,   
});


//Smooth scroll
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault(); // Отменяем стандартное поведение ссылки

      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = window.innerWidth < 992 ? 72 : 92; // Учитываем отступ в зависимости от ширины экрана
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth' // Плавный скроллинг
        });
      }
    });
  });
});



//Mob Menu
document.addEventListener("DOMContentLoaded", function() {
  function mobMenu() {
      let e = $('[data-btn="burger"]'); // Кнопка бургера
      let t = $('[data-menu="mob"]');  // Мобильное меню

      // Функция блокировки/разблокировки прокрутки
      function toggleScroll(block) {
          if (block) {
              document.body.style.overflow = "hidden"; // Блокировка прокрутки
          } else {
              document.body.style.overflow = ""; // Разблокировка прокрутки
          }
      }

      // Обработка клика по кнопке бургера
      e.on("click", function(a) {
          a.stopPropagation(); // Остановка всплытия события
          e.toggleClass("active"); // Переключение класса у кнопки
          t.toggleClass("active"); // Переключение класса у меню

          // Блокируем или разблокируем прокрутку в зависимости от состояния меню
          toggleScroll(t.hasClass("active"));
      });

      // Обработка клика по ссылке в меню
      $(".m-menu__link").on("click", function(e) {
          e.stopPropagation(); // Остановка всплытия события
          $(this).next().toggleClass("active"); // Открытие/закрытие вложенного подменю
          $(this).toggleClass("active"); // Переключение класса у ссылки
      });

      // Закрытие меню при клике вне его области
      $(document).on("click", function(a) {
          if (
              !e.is(a.target) && // Клик не на кнопку бургера
              !t.is(a.target) && // Клик не на мобильное меню
              t.has(a.target).length === 0 // Клик не внутри мобильного меню
          ) {
              t.removeClass("active"); // Удаление класса у меню
              e.removeClass("active"); // Удаление класса у кнопки бургера
              toggleScroll(false); // Разблокировка прокрутки
          }
      });
  }

  mobMenu();
});







// Accordion
document.addEventListener('DOMContentLoaded', function () {
  const accordionItems = document.querySelectorAll('.accordion__item');
  accordionItems.forEach((item) => {
    const title = item.querySelector('.accordion__title');
    const collapse = item.querySelector('.accordion__collapse');

    if (title && collapse) {
      title.addEventListener('click', () => {
        // Переключаем текущий аккордеон
        const isActive = title.classList.toggle('accordion__title--active');
        if (isActive) {
          collapse.style.maxHeight = `${collapse.scrollHeight}px`; // Устанавливаем высоту
        } else {
          collapse.style.maxHeight = '0'; // Сворачиваем
        }
      });

      // Устанавливаем начальное значение max-height для плавной анимации
      collapse.style.maxHeight = '0';
    }
  });
});



//Send Form
function sendForm() {
  const form = document.getElementById('cbForm');
  if (!form) return;

  const callout = form.querySelector('.cbform-callout');
  const alert = form.querySelector('.cbform-alert');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Сброс сообщений
    if (callout) callout.classList.remove('active');
    if (alert) alert.classList.remove('active');

    // Валидация
    let errors = [];

    const nameInput = form.querySelector('#username');
    if (!nameInput || !/^[a-zA-Zа-яА-ЯёЁ\\s]+$/.test(nameInput.value.trim())) {
      errors.push('Пожалуйста, введите корректное имя (только буквы и пробелы).');
    }

    const phoneInput = form.querySelector('#usertel');
    if (
      !phoneInput ||
      !/^\+7\s?\(\d{3}\)\s?\d{3}-\d{4}$/.test(phoneInput.value.trim())
    ) {
      errors.push('Пожалуйста, введите корректный российский номер в формате +7 (XXX) XXX-XXXX.');
    }

    if (errors.length > 0) {
      if (alert) {
        alert.textContent = errors.join(' ');
        alert.classList.add('active');
      } else {
        window.alert(errors.join(' '));
      }
      return;
    }

    // Отправка формы
    form.classList.add('sending');
    try {
      const formData = new FormData(form);
      const response = await fetch('/send.php', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.message === 'Complete') {
        if (callout) {
          callout.textContent = 'Спасибо! Ваша заявка на расчёт отправлена, мы свяжемся с вами';
          callout.classList.add('active');
        } else {
          window.alert('Спасибо! Ваша заявка на расчёт отправлена, мы свяжемся с вами');
        }
        // Отправка цели в Яндекс.Метрику
        if (typeof ym === 'function') {
          ym(76140646, 'reachGoal', 'form-send');
        }
        form.reset();
      } else {
        if (alert) {
          alert.textContent = 'Ошибка при отправке формы. Попробуйте позже.';
          alert.classList.add('active');
        } else {
          window.alert('Ошибка при отправке формы. Попробуйте позже.');
        }
      }
    } catch (err) {
      if (alert) {
        alert.textContent = 'Ошибка соединения с сервером. Попробуйте позже.';
        alert.classList.add('active');
      } else {
        window.alert('Ошибка соединения с сервером. Попробуйте позже.');
      }
    }
    form.classList.remove('sending');
    // Автоматически скрывать сообщения через 5 секунд
    setTimeout(() => {
      if (callout) callout.classList.remove('active');
      if (alert) alert.classList.remove('active');
    }, 5000);
  });
}

window.onload = sendForm;







document.addEventListener('DOMContentLoaded', function() {
  // Данные размеров для каждой формы
  const sizeOptions = {
    square: [
      { value: "600x600", label: "600x600" },
      { value: "700x700", label: "700x700" },
      { value: "800x800", label: "800x800" },
      { value: "900x900", label: "900x900" },
      { value: "1000x1000", label: "1000x1000" }
    ],
    rectangle: [
      { value: "1000x700", label: "1000x700" },
      { value: "1200x800", label: "1200x800" },
      { value: "1200x900", label: "1200x900" },
      { value: "1380x800", label: "1380x800" },
      { value: "1380x900", label: "1380x900" },
      { value: "1380x1000", label: "1380x1000" }
    ],
    round: [
      { value: "d600", label: "Ø600" },
      { value: "d700", label: "Ø700" },
      { value: "d800", label: "Ø800" },
      { value: "d900", label: "Ø900" },
      { value: "d1000", label: "Ø1000" }
    ]
  };

  // Кастомный селект
  function initCustomSelects() {
    document.querySelectorAll('.custom-select').forEach(function(select) {
      // Сохраняем плейсхолдер из <span> в data-placeholder
      const selected = select.querySelector('.custom-select__selected');
      const span = selected.querySelector('span');
      if (span) {
        select.dataset.placeholder = span.textContent.trim();
      }
      initSelectOptions(select);
    });
  }

  // Функция для навешивания обработчиков на опции селекта
  function initSelectOptions(select) {
    const selected = select.querySelector('.custom-select__selected');
    const dropdown = select.querySelector('.custom-select__dropdown');
    const isMulti = select.hasAttribute('data-multiselect');

    // Открытие/закрытие
    selected.addEventListener('click', function(e) {
      e.stopPropagation();
      document.querySelectorAll('.custom-select').forEach(s => {
        if (s !== select) s.classList.remove('open');
      });
      select.classList.toggle('open');
    });

    if (isMulti) {
      // Для мультиселекта
      const checkboxes = dropdown.querySelectorAll('input[type="checkbox"]');
      checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function(e) {
          updateMultiSelected(select);
          updateCustomFilters();
        });
      });
      // При инициализации
      updateMultiSelected(select);
    } else {
      // Для одиночного селекта
      const options = dropdown.querySelectorAll('.custom-select__option');
      options.forEach(option => {
        option.addEventListener('click', function(e) {
          options.forEach(o => o.classList.remove('selected'));
          option.classList.add('selected');
          // Меняем только текст внутри <span>, чтобы не удалять стрелку
          const span = selected.querySelector('span');
          if (span) {
            span.textContent = option.textContent;
          } else {
            selected.textContent = option.textContent;
          }
          selected.dataset.value = option.dataset.value;
          select.classList.remove('open');
          updateCustomFilters();
        });
      });
    }
  }

  // Обновление отображения выбранных значений для мультиселекта
  function updateMultiSelected(select) {
    const selected = select.querySelector('.custom-select__selected');
    const checkboxes = select.querySelectorAll('input[type="checkbox"]');
    const checked = Array.from(checkboxes).filter(cb => cb.checked);
    const span = selected.querySelector('span');
    const placeholder = select.dataset.placeholder || '';
    if (checked.length === 0) {
      if (span) span.textContent = placeholder;
      selected.dataset.value = '';
    } else {
      const values = checked.map(cb => cb.parentElement.textContent.trim());
      if (span) span.textContent = values.join(', ');
      selected.dataset.value = checked.map(cb => cb.value).join(',');
    }
  }

  // Закрытие при клике вне селекта
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.custom-select')) {
      document.querySelectorAll('.custom-select').forEach(s => s.classList.remove('open'));
    }
  });

  // Фильтрация карточек
  function updateCustomFilters() {
    // Для shape
    let shape = [];
    const shapeSelect = document.querySelector('[data-filter="shape"]');
    if (shapeSelect && shapeSelect.hasAttribute('data-multiselect')) {
      const checked = shapeSelect.querySelectorAll('input[type="checkbox"]:checked');
      shape = Array.from(checked).map(cb => cb.value);
    } else {
      shape = [document.querySelector('[data-filter="shape"] .custom-select__option.selected')?.dataset.value || ''];
    }
    // Для material
    let material = [];
    const materialSelect = document.querySelector('[data-filter="material"]');
    if (materialSelect && materialSelect.hasAttribute('data-multiselect')) {
      const checked = materialSelect.querySelectorAll('input[type="checkbox"]:checked');
      material = Array.from(checked).map(cb => cb.value);
    } else {
      material = [document.querySelector('[data-filter="material"] .custom-select__option.selected')?.dataset.value || ''];
    }
    // Для veneer
    let veneer = [];
    const veneerSelect = document.querySelector('[data-filter="veneer"]');
    if (veneerSelect && veneerSelect.hasAttribute('data-multiselect')) {
      const checked = veneerSelect.querySelectorAll('input[type="checkbox"]:checked');
      veneer = Array.from(checked).map(cb => cb.value);
    } else {
      veneer = [document.querySelector('[data-filter="veneer"] .custom-select__option.selected')?.dataset.value || ''];
    }

    document.querySelectorAll('#tabletopCatalog .catalog-card').forEach(card => {
      let match = true;
      if (shape.length && shape[0] !== '') {
        if (!shape.includes(card.dataset.shape)) match = false;
      }
      if (material.length && material[0] !== '') {
        if (!material.includes(card.dataset.material)) match = false;
      }
      if (veneer.length && veneer[0] !== '') {
        if (!veneer.includes(card.dataset.veneer)) match = false;
      }
      card.style.display = match ? '' : 'none';
    });
  }

  // Инициализация
  initCustomSelects();
  // Не выделяем ничего при инициализации — плейсхолдер остается
  document.querySelectorAll('.custom-select').forEach(select => {
    select.querySelector('.custom-select__selected').dataset.value = '';
  });
});







// Счетчик на иконке корзины в хедере и мобильном меню
function initHeaderCartCounter() {
  const headerCartBtn = document.querySelector('.header-bottom__btn.cart-btn');
  const mobileCartBtn = document.querySelector('.mm__btn.cart-btn');
  let headerCounter = headerCartBtn ? headerCartBtn.querySelector('.cart-btn__counter') : null;
  let mobileCounter = mobileCartBtn ? mobileCartBtn.querySelector('.cart-btn__counter') : null;
  let count = 0;

  document.querySelectorAll('.catalog-card .btn.btn-accent').forEach(btn => {
    btn.addEventListener('click', function(e) {
      count++;
      // Хедер
      if (headerCartBtn) {
        if (!headerCounter) {
          headerCounter = document.createElement('span');
          headerCounter.className = 'cart-btn__counter';
          headerCounter.textContent = '1';
          headerCartBtn.appendChild(headerCounter);
        } else {
          headerCounter.textContent = String(count);
        }
      }
      // Мобильное меню
      if (mobileCartBtn) {
        if (!mobileCounter) {
          mobileCounter = document.createElement('span');
          mobileCounter.className = 'cart-btn__counter';
          mobileCounter.textContent = '1';
          mobileCartBtn.appendChild(mobileCounter);
        } else {
          mobileCounter.textContent = String(count);
        }
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initHeaderCartCounter();
});






