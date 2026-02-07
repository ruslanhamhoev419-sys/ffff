// modal.js - Подключить на ВСЕХ HTML страницах

document.addEventListener('DOMContentLoaded', function() {
    // Элементы модального окна
    const subscriptionModal = document.getElementById('subscriptionModal');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const addBtn = document.getElementById('addBtn');
    
    // Элементы календаря
    const datePicker = document.getElementById('datePicker');
    const datePickerClose = document.querySelector('.date-picker-close');
    const dateInput = document.getElementById('dateInput');
    const selectDateBtn = document.getElementById('selectDate');
    const currentDateElement = document.getElementById('currentDate');
    const prevDateBtn = document.getElementById('prevDate');
    const nextDateBtn = document.getElementById('nextDate');
    
    // Элементы формы
    const subscriptionName = document.getElementById('subscriptionName');
    const subscriptionPrice = document.getElementById('subscriptionPrice');
    const periodBtns = document.querySelectorAll('.period-btn');
    const statusOptions = document.querySelectorAll('.status-option');
    
    // Текущая дата
    let selectedDate = new Date();
    selectedDate.setDate(selectedDate.getDate() + 7); // По умолчанию +7 дней от сегодня
    
    // Функция открытия модального окна
    function openSubscriptionModal() {
        subscriptionModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Сброс формы
        resetForm();
        
        // Установить фокус на поле названия
        setTimeout(() => {
            subscriptionName.focus();
        }, 300);
    }
    
    // Функция закрытия модального окна
    function closeSubscriptionModal() {
        subscriptionModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    // Функция открытия календаря
    function openDatePicker() {
        datePicker.style.display = 'flex';
        // Установить текущую выбранную дату в input
        const formattedDate = selectedDate.toISOString().split('T')[0];
        dateInput.value = formattedDate;
    }
    
    // Функция закрытия календаря
    function closeDatePicker() {
        datePicker.style.display = 'none';
    }
    
    // Функция форматирования даты
    function formatDate(date) {
        const options = { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        };
        return date.toLocaleDateString('ru-RU', options);
    }
    
    // Функция обновления отображаемой даты
    function updateDateDisplay() {
        currentDateElement.textContent = formatDate(selectedDate);
    }
    
    // Функция сброса формы
    function resetForm() {
        subscriptionName.value = '';
        subscriptionPrice.value = '';
        
        // Сбросить период (выбрать месяц)
        periodBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.period === 'month') {
                btn.classList.add('active');
            }
        });
        
        // Сбросить статус (выбрать активна)
        statusOptions.forEach(option => {
            option.classList.remove('active');
            if (option.dataset.status === 'active') {
                option.classList.add('active');
            }
        });
        
        // Сбросить дату (по умолчанию +7 дней)
        selectedDate = new Date();
        selectedDate.setDate(selectedDate.getDate() + 7);
        updateDateDisplay();
    }
    
    // Обработчики для кнопок добавления подписки на странице
    document.addEventListener('click', function(e) {
        // Кнопки на главном экране
        if (e.target.closest('.add-subscription-btn')) {
            e.preventDefault();
            openSubscriptionModal();
        }
        
        // Кнопки на экране подписок
        if (e.target.closest('.primary-add-button') || 
            e.target.closest('.secondary-add-button')) {
            e.preventDefault();
            openSubscriptionModal();}
    });
    
    // Закрытие модального окна
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeSubscriptionModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeSubscriptionModal);
    }
    
    // Клик вне модального окна
    subscriptionModal.addEventListener('click', function(e) {
        if (e.target === subscriptionModal) {
            closeSubscriptionModal();
        }
    });
    
    // Управление периодичностью
    periodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            periodBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Управление статусом
    statusOptions.forEach(option => {
        option.addEventListener('click', function() {
            statusOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Открытие календаря при клике на дату
    currentDateElement.addEventListener('click', openDatePicker);
    
    // Навигация по датам
    prevDateBtn.addEventListener('click', function() {
        selectedDate.setDate(selectedDate.getDate() - 1);
        updateDateDisplay();
    });
    
    nextDateBtn.addEventListener('click', function() {
        selectedDate.setDate(selectedDate.getDate() + 1);
        updateDateDisplay();
    });
    
    // Закрытие календаря
    datePickerClose.addEventListener('click', closeDatePicker);
    
    datePicker.addEventListener('click', function(e) {
        if (e.target === datePicker) {
            closeDatePicker();
        }
    });
    
    // Выбор даты из календаря
    selectDateBtn.addEventListener('click', function() {
        if (dateInput.value) {
            selectedDate = new Date(dateInput.value);
            updateDateDisplay();
            closeDatePicker();
        }
    });
    
    // Нажатие Enter для выбора даты
    dateInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            selectDateBtn.click();
        }
    });
    
    // Обработка добавления подписки
    addBtn.addEventListener('click', function() {
        const name = subscriptionName.value.trim();
        const price = subscriptionPrice.value.trim();
        const period = document.querySelector('.period-btn.active').dataset.period;
        const status = document.querySelector('.status-option.active').dataset.status;
        const date = selectedDate;
        
        // Валидация
        if (!name) {
            alert('Пожалуйста, введите название подписки');
            subscriptionName.focus();
            return;
        }
        
        if (!price || parseFloat(price) <= 0) {
            alert('Пожалуйста, введите корректную стоимость');
            subscriptionPrice.focus();
            return;
        }
        
        // Создание объекта подписки
        const subscription = {
            id: Date.now(),
            name: name,
            price: parseFloat(price),
            period: period,
            nextPayment: date.toISOString().split('T')[0],
            status: status,
            addedDate: new Date().toISOString().split('T')[0]
        };
        
        // Здесь можно добавить логику сохранения подписки
        // Например, в localStorage или отправку на сервер
        saveSubscription(subscription);
        
        // Закрытие модального окна
        closeSubscriptionModal();
        
        // Показ уведомления
        showNotification('Подписка успешно добавлена!');
    });
    
    // Функция сохранения подписки
    function saveSubscription(subscription) {
        // Получаем существующие подписки из localStorage
        let subscriptions = JSON.parse(localStorage.getItem('truebill_subscriptions')) || [];
        
        // Добавляем новую подписку
        subscriptions.push(subscription);
        
        // Сохраняем обратно в localStorage
        localStorage.setItem('truebill_subscriptions', JSON.stringify(subscriptions));
        
        console.log('Подписка сохранена:', subscription);
    }
    
    // Функция показа уведомления
    function showNotification(message) {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">✓</div>
                <div class="notification-text">${message}</div>
            </div>
        `;
        
        // Добавляем стили для уведомления
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(135deg, #34c759 0%, #30d158 100%);
                color: white;
                padding: 15px 25px;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(52, 199, 89, 0.3);
                z-index: 10002;
                animation: slideInRight 0.3s ease-out, fadeOut 0.3s ease-out 2.7s forwards;
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            .notification-icon {
                font-size: 20px;
                font-weight: bold;
            }
            .notification-text {
                font-size: 16px;
                font-weight: 600;
            }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        // Добавляем уведомление на страницу
        document.body.appendChild(notification);
        
        // Удаляем уведомление через 3 секунды
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            if (style.parentNode) {
                style.parentNode.removeChild(style);
            }
        }, 3000);
    }
    
    // Инициализация даты
    updateDateDisplay();
    
    // Установка минимальной даты в календаре (сегодня)
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Эффект при фокусе на поле ввода
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // Добавляем стили для фокуса
    const focusStyle = document.createElement('style');
    focusStyle.textContent = `
        .form-group.focused .form-label {
            color: #8a68fa;
        }
        .form-group.focused .form-input {
            border-color: #8a68fa;
        }
    `;
    document.head.appendChild(focusStyle);
});








// recurring.js - обновленная версия с отображением списка подписок

document.addEventListener('DOMContentLoaded', function() {
    // Элементы навигации
    const navItems = document.querySelectorAll('.nav-item');
    
    // Элементы для работы с подписками
    const subscriptionsContainer = document.getElementById('subscriptionsContainer');
    const emptyStateCard = document.getElementById('emptyStateCard');
    const subscriptionCount = document.getElementById('subscriptionCount');
    const yearlyCost = document.getElementById('yearlyCost');
    const addSubscriptionBtn = document.getElementById('addSubscriptionBtn');
    const addSubscriptionBtn2 = document.getElementById('addSubscriptionBtn2');
    
    // Функция переключения активного пункта меню
    function setActiveNav(item) {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
    }
    
    // Обработчики кликов для навигации
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const screen = this.getAttribute('data-screen');
            setActiveNav(this);
            
            if (screen !== 'recurring') {
                window.location.href = `${screen}.html`;
            }
        });
    });
    
    // Обработчик кнопки "Назад"
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('click', function() {
            window.history.back();
        });
    }
    
    // Загрузка подписок из localStorage
    function loadSubscriptions() {
        const subscriptions = JSON.parse(localStorage.getItem('truebill_subscriptions')) || [];
        updateSubscriptionStats(subscriptions);
        
        if (subscriptions.length > 0) {
            emptyStateCard.style.display = 'none';
            subscriptionsContainer.style.display = 'block';
            renderSubscriptions(subscriptions);
        } else {
            emptyStateCard.style.display = 'block';
            subscriptionsContainer.style.display = 'none';
        }
    }
    
    // Обновление статистики
    function updateSubscriptionStats(subscriptions) {
        const count = subscriptions.length;
        subscriptionCount.textContent = `${count} подпис${getRussianPlural(count, 'ка', 'ки', 'ок')}`;
        
        let totalYearly = 0;
        subscriptions.forEach(sub => {
            if (sub.period === 'month') totalYearly += sub.price * 12;
            else if (sub.period === 'year') totalYearly += sub.price;
        });
        
        yearlyCost.textContent = `₽${totalYearly.toFixed(0)}/год`;
        
        window.dispatchEvent(new CustomEvent('subscriptionsUpdated', {
            detail: { subscriptions }
        }));
    }
    
    function getRussianPlural(number, one, few, many) {
        const n = Math.abs(number) % 100;
        const n1 = n % 10;
        if (n > 10 && n < 20) return many;
        if (n1 > 1 && n1 < 5) return few;
        if (n1 === 1) return one;
        return many;
    }
    
    // Отрисовка подписок
    function renderSubscriptions(subscriptions) {
        subscriptionsContainer.innerHTML = '';
        subscriptions.sort((a, b) => new Date(a.nextPayment) - new Date(b.nextPayment));
        subscriptions.forEach((sub, index) => {
            const el = createSubscriptionElement(sub);
            subscriptionsContainer.appendChild(el);
        });
    }
    
    function createSubscriptionElement(subscription) {
        const { id, name, price, period, nextPayment, status } = subscription;
        const date = new Date(nextPayment);
        const formattedDate = formatDate(date);
        const formattedPrice = formatPrice(price);
        
        const div = document.createElement('div');
        div.className = `subscription-item ${status}`;
        div.dataset.id = id;
        
        div.innerHTML = `
            <div class="subscription-info">
                <div class="subscription-name">${name}</div>
                <div class="subscription-details">
                    <span class="subscription-price">${formattedPrice} ₽/${period === 'month' ? 'мес' : 'год'}</span>
                    <span class="subscription-period">•</span>
                    <span class="subscription-next">📅 ${formattedDate}</span>
                </div>
                <div class="subscription-status status-${status}">${status === 'active' ? 'Активна' : 'Неактивна'}</div>
            </div>
            <div class="subscription-actions">
                <button class="subscription-edit" data-id="${id}">✏️</button>
                <button class="subscription-delete" data-id="${id}">🗑️</button>
            </div>
        `;
        
        return div;
    }
    
    function formatDate(date) {
        const now = new Date();
        const tomorrow = new Date();
        tomorrow.setDate(now.getDate() + 1);
        
        if (date.toDateString() === now.toDateString()) return 'Сегодня';
        if (date.toDateString() === tomorrow.toDateString()) return 'Завтра';
        
        const weekFromNow = new Date();
        weekFromNow.setDate(now.getDate() + 7);
        if (date < weekFromNow) {
            const days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
            return `В ${days[date.getDay()]}`;
        }
        
        const day = date.getDate();
        const month = date.toLocaleString('ru-RU', { month: 'short' });
        return `${day} ${month}`;
    }
    
    function formatPrice(price) {
        return price % 1 === 0 ? price.toFixed(0) : price.toFixed(2);
    }
    
    // Добавление подписки через кнопки
    if (addSubscriptionBtn) {
        addSubscriptionBtn.addEventListener('click', e => { e.preventDefault(); openSubscriptionModal(); });
    }
    if (addSubscriptionBtn2) {
        addSubscriptionBtn2.addEventListener('click', e => { e.preventDefault(); openSubscriptionModal(); });
    }
    
    function openSubscriptionModal() {
        const modal = document.getElementById('subscriptionModal');
        if (modal) modal.style.display = 'flex';
    }
    
    // Удаление и редактирование
    subscriptionsContainer.addEventListener('click', function(e) {
        if (e.target.closest('.subscription-delete')) {
            const id = e.target.closest('.subscription-delete').dataset.id;
            deleteSubscription(id);
        }
        if (e.target.closest('.subscription-edit')) {
            const id = e.target.closest('.subscription-edit').dataset.id;
            editSubscription(id);
        }
    });
    
    function deleteSubscription(id) {
        if (confirm('Вы уверены, что хотите удалить эту подписку?')) {
            const subs = JSON.parse(localStorage.getItem('truebill_subscriptions')) || [];
            const updated = subs.filter(sub => sub.id != id);
            localStorage.setItem('truebill_subscriptions', JSON.stringify(updated));
            loadSubscriptions();
            showNotification('Подписка удалена!');
        }
    }
    
    function editSubscription(id) {
        alert('Редактирование будет доступно в следующем обновлении!');
    }
    
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #ff3b30 0%, #ff453a 100%);
            color: white;
            padding: 15px 25px;
            border-radius: 16px;
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(255, 59, 48, 0.3);
            animation: slideIn 0.3s ease-out, fadeOut 0.3s ease-out 2.7s forwards;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
    
    // Слушаем события добавления подписки
    window.addEventListener('subscriptionAdded', () => setTimeout(loadSubscriptions, 100));
    
    // Загружаем подписки при старте
    loadSubscriptions();
    
    // Обновление времени
    function updateTime() {
        const now = new Date();
        const timeElement = document.querySelector('.time');
        if (timeElement) {
            timeElement.textContent = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', hour12: false });
        }
    }
    updateTime();
    setInterval(updateTime, 60000);
});






