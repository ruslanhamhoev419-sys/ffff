// modal.js - обновленная версия с отправкой событий

// ... существующий код modal.js ...

// В функции сохранения подписки (внутри addBtn.addEventListener('click', ...)):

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
    
    // Сохранение подписки
    let subscriptions = JSON.parse(localStorage.getItem('truebill_subscriptions')) || [];
    subscriptions.push(subscription);
    localStorage.setItem('truebill_subscriptions', JSON.stringify(subscriptions));
    
    // Закрытие модального окна
    closeSubscriptionModal();
    
    // Отправка события о добавлении подписки
    const subscriptionAddedEvent = new CustomEvent('subscriptionAdded', {
        detail: { subscription }
    });
    window.dispatchEvent(subscriptionAddedEvent);
    
    // Отправка события об обновлении подписок
    const subscriptionsUpdatedEvent = new CustomEvent('subscriptionsUpdated', {
        detail: { subscriptions }
    });
    window.dispatchEvent(subscriptionsUpdatedEvent);
    
    // Показ уведомления
    showNotification('Подписка успешно добавлена!');
});

// ... остальной код modal.js ...



