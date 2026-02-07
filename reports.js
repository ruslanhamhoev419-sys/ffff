// Инициализация экрана Reports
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

      // если используешь разные HTML-страницы
      if (screen && !screen.includes('reports')) {
        window.location.href = `${screen}.html`;
      }
    });
  });

  /* ===== BACK BUTTON ===== */
  const backButton = document.querySelector('.back-button');
  if (backButton) {
    backButton.addEventListener('click', () => window.history.back());
  }

  /* ===== CHART BARS HOVER ===== */
  const chartBars = document.querySelectorAll('.chart-bar');

  chartBars.forEach(bar => {
    const originalHeight = bar.style.height || '50%';

    bar.addEventListener('mouseenter', function () {
      this.style.transition = 'height 0.3s ease';
      this.style.height = `calc(${originalHeight} + 10%)`;
    });

    bar.addEventListener('mouseleave', function () {
      this.style.height = originalHeight;
    });
  });

  /* ===== METRIC CARDS HOVER ===== */
  const metricCards = document.querySelectorAll('.metric-card');

  metricCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transition = 'all 0.3s ease';
      this.style.transform = 'translateY(-8px) scale(1.02)';
      this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '';
    });
  });

  /* ===== LIVE TIME ===== */
  function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    const timeElement = document.querySelector('.time');
    if (timeElement) {
      timeElement.textContent = timeString;
    }
  }

  updateTime();
  setInterval(updateTime, 60000);

  /* ===== APPEAR ANIMATION ===== */
  const animatedElements = document.querySelectorAll(
    '.stats-summary, .chart-section, .earned-details, .metrics-grid, .bills-section'
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';

    setTimeout(() => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 120 * (index + 1));
  });

  /* ===== RANDOM CHART DATA (OPTIONAL) ===== */
  function updateChartData() {
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach(bar => {
      const randomHeight = Math.floor(Math.random() * 70) + 20;
      bar.style.height = `${randomHeight}%`;
    });
  }

  // setInterval(updateChartData, 10000);

  /* ===== PARALLAX SCROLL ===== */
  const chartSection = document.querySelector('.chart-section');
  const earnedSection = document.querySelector('.earned-details');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    if (chartSection) {
      chartSection.style.transform = `translateY(${scrolled * 0.1}px)`;
    }

    if (earnedSection) {
      earnedSection.style.transform = `translateY(${scrolled * 0.05}px)`;
    }
  });

  /* ===== EMPTY STATE CLICK ===== */
  const emptyBills = document.querySelector('.empty-bills');
  if (emptyBills) {
    emptyBills.addEventListener('click', function () {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);

      console.log('Открытие формы добавления счета');
    });
  }

  /* ===== STAT ITEMS ===== */
  const statItems = document.querySelectorAll('.stat-item');

  statItems.forEach(item => {
    item.addEventListener('click', function () {
      const type = this.classList.contains('earned')
        ? 'Заработано'
        : 'Потрачено';

      console.log(`Просмотр деталей: ${type}`);

      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });

});
