// Инициализация экрана Transactions
document.addEventListener('DOMContentLoaded', function () {

  /* ===== NAVIGATION ===== */
  const navItems = document.querySelectorAll('.nav-item');

  function setActiveNav(item) {
    navItems.forEach(nav => nav.classList.remove('active'));
    item.classList.add('active');
  }

  navItems.forEach(item => {
    item.addEventListener('click', function () {
      const screen = this.dataset.screen;
      setActiveNav(this);

      if (screen && !screen.includes('transactions')) {
        window.location.href = `${screen}.html`;
      }
    });
  });

  /* ===== BACK BUTTON ===== */
  const backButton = document.querySelector('.back-button');
  if (backButton) {
    backButton.addEventListener('click', () => window.history.back());
  }

  /* ===== SETTINGS ITEMS ===== */
  const settingItems = document.querySelectorAll('.setting-item');

  settingItems.forEach(item => {
    item.addEventListener('click', function () {
      const labelEl = this.querySelector('.setting-label');
      const valueEl = this.querySelector('.setting-value');

      const label = labelEl ? labelEl.textContent : '';
      const value = valueEl ? valueEl.textContent : '';

      this.style.transform = 'scale(0.97)';
      this.style.boxShadow = 'inset 0 0 20px rgba(138,104,250,0.2)';

      console.log(`Открытие настройки: ${label} = ${value}`);

      setTimeout(() => {
        this.style.transform = '';
        this.style.boxShadow = '';

        if (label === 'Валюта') {
          alert(`Выбор валюты. Текущая: ${value}`);
        } else if (label === 'Язык') {
          alert(`Выбор языка. Текущий: ${value}`);
        }
      }, 150);
    });

    item.addEventListener('mouseenter', function () {
      this.style.transition = 'all 0.3s ease';
    });
  });

  /* ===== EMPTY BILLS ===== */
  const billsEmpty = document.querySelector('.bills-empty');
  if (billsEmpty) {
    billsEmpty.addEventListener('click', function () {
      this.style.transform = 'scale(0.98)';

      console.log('Открытие формы добавления счетов');

      setTimeout(() => {
        this.style.transform = '';
        alert('Форма добавления счетов будет открыта здесь');
      }, 150);
    });
  }

  /* ===== EMPTY TRANSACTIONS ===== */
  const transactionsEmpty = document.querySelector('.transactions-empty');
  if (transactionsEmpty) {
    transactionsEmpty.addEventListener('click', function () {
      this.style.animation = 'none';
      setTimeout(() => (this.style.animation = ''), 10);

      console.log('Обновление списка транзакций');

      const icon = this.querySelector('.empty-icon');
      if (!icon) return;

      icon.textContent = '🔄';
      icon.style.animation = 'spin 1s linear infinite';

      setTimeout(() => {
        icon.textContent = '📋';
        icon.style.animation = '';
        alert('Список транзакций обновлен');
      }, 1000);
    });
  }

  /* ===== LIVE TIME ===== */
  function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    const timeElement = document.querySelector('.time');
    if (timeElement) timeElement.textContent = timeString;
  }

  updateTime();
  setInterval(updateTime, 60000);

  /* ===== SPIN ANIMATION ===== */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  /* ===== APPEAR ANIMATION ===== */
  const animatedElements = document.querySelectorAll(
    '.transactions-empty, .settings-section:not(.duplicate), .bills-section, .settings-section.duplicate'
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';

    setTimeout(() => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 120 * (index + 1));
  });

  /* ===== PARALLAX + HEADER ===== */
  let lastScrollTop = 0;
  const header = document.querySelector('.screen-header');

  window.addEventListener('scroll', function () {
    if (window.innerWidth > 768) return;

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (header) {
      header.style.transition = 'transform 0.3s ease';
      header.style.transform =
        scrollTop > lastScrollTop && scrollTop > 50
          ? 'translateY(-100%)'
          : 'translateY(0)';
    }

    lastScrollTop = scrollTop;

    if (transactionsEmpty) {
      transactionsEmpty.style.transform = `translateY(${scrollTop * 0.1}px)`;
    }
  });

  /* ===== SECTION HOVER ===== */
  const sections = document.querySelectorAll('.settings-section, .bills-section');

  sections.forEach(section => {
    section.addEventListener('mouseenter', function () {
      const title = this.querySelector('.section-title');
      if (title) {
        title.style.transition = 'transform 0.3s ease';
        title.style.transform = 'translateX(10px)';
      }
    });

    section.addEventListener('mouseleave', function () {
      const title = this.querySelector('.section-title');
      if (title) title.style.transform = 'translateX(0)';
    });
  });

  /* ===== DUPLICATE SECTION ===== */
  const duplicateSection = document.querySelector('.settings-section.duplicate');
  if (duplicateSection) {
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
      @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%,60% { transform: translateX(-5px); }
        40%,80% { transform: translateX(5px); }
      }
    `;
    document.head.appendChild(shakeStyle);

    duplicateSection.addEventListener('click', function () {
      this.style.animation = 'shake 0.5s';

      console.log('Дубликат секции настроек');

      setTimeout(() => {
        this.style.animation = '';
        alert('Это дубликат раздела настроек');
      }, 500);
    });
  }

});
