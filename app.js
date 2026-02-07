
// script.js - Полный рабочий функционал Dashboard

document.addEventListener('DOMContentLoaded', function() {
    // Навигация
    const navItems = document.querySelectorAll('.nav-item');

    // Элементы UI
    const monthlyExpensesElement = document.getElementById('monthlyExpenses');
    const progressIndicator = document.getElementById('progressIndicator');
    const comparisonText = document.getElementById('comparisonText');
    const subscriptionStatus = document.getElementById('subscriptionStatus');
    const riskLabel = document.getElementById('riskLabel');
    const subscriptionAlert = document.getElementById('subscriptionAlert');
    const headerRight = document.querySelector('.header-right');

    let previousMonthExpenses = localStorage.getItem('previousMonthExpenses') || 0;

    function init() {
        updateCurrentDate();
        updateTime();
        setInterval(updateTime, 60000); // обновление времени каждую минуту
        loadDashboardData();
        setInterval(loadDashboardData, 60000); // обновление данных каждую минуту
    }

    // ===================== LOAD DASHBOARD DATA =====================
    function loadDashboardData() {
        const subscriptions = JSON.parse(localStorage.getItem('truebill_subscriptions')) || [];
        const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active');

        const monthlyExpenses = calculateMonthlyExpenses(activeSubscriptions);
        updateMonthlyExpenses(monthlyExpenses);
        updateComparison(compareWithPreviousMonth(monthlyExpenses));
        updateSubscriptionStatus(activeSubscriptions);
    }

    function calculateMonthlyExpenses(subscriptions) {
        return Math.round(subscriptions.reduce((total, sub) => {
            if (sub.period === 'month') total += parseFloat(sub.price);
            if (sub.period === 'year') total += parseFloat(sub.price)/12;
            return total;
        }, 0));
    }

    function compareWithPreviousMonth(currentAmount) {
        const previousAmount = parseFloat(previousMonthExpenses);
        const difference = currentAmount - previousAmount;
        const percentage = previousAmount > 0 ? Math.abs((difference / previousAmount) * 100) : 0;
        return {
            difference,
            percentage: Math.round(percentage),
            isIncrease: difference > 0,
            isDecrease: difference < 0,
            isEqual: difference === 0
        };
    }

    function updateMonthlyExpenses(amount) {
        if (!monthlyExpensesElement) return;
        monthlyExpensesElement.textContent = `₽${amount}`;
        monthlyExpensesElement.style.animation = 'none';
        setTimeout(() => monthlyExpensesElement.style.animation = 'pulse 2s infinite', 10);
    }

    function updateComparison(comparison) {
        if (!progressIndicator || !comparisonText) return;
        progressIndicator.classList.remove('up','down','equal');

        if (comparison.isIncrease) {
            progressIndicator.classList.add('up');
            progressIndicator.textContent = '📈';
            comparisonText.textContent = `₽${Math.abs(comparison.difference)} больше, чем в прошлом месяце (${comparison.percentage}%)`;
        } else if (comparison.isDecrease) {
            progressIndicator.classList.add('down');
            progressIndicator.textContent = '📉';
            comparisonText.textContent = `₽${Math.abs(comparison.difference)} меньше, чем в прошлом месяце (${comparison.percentage}%)`;
        } else {
            progressIndicator.classList.add('equal');
            progressIndicator.textContent = '☑️';
            comparisonText.textContent = 'Сумма такая же, как в прошлом месяце';
        }
    }

    function updateSubscriptionStatus(subscriptions) {
        if (!subscriptionStatus || !riskLabel || !subscriptionAlert) return;

        const count = subscriptions.length;
        subscriptionStatus.className = 'subscription-status';

        if (count === 0) {
            riskLabel.textContent = 'Нет активных подписок';
            subscriptionAlert.textContent = 'Добавьте первую подписку';
        } else {
            riskLabel.textContent = `Активные подписки: ${count}`;
            subscriptionAlert.textContent = subscriptions.map(sub => sub.name).join(', ');
        }
    }

    // ===================== ВРЕМЯ И ДАТА =====================
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit', hour12:false});
        const timeElement = document.querySelector('.time');
        if (timeElement) timeElement.textContent = timeString;
    }

    function updateCurrentDate() {
        if (!headerRight) return;
        const now = new Date();
        headerRight.textContent = now.toLocaleDateString('ru-RU', {day:'numeric', month:'long'});
    }

    // ===================== СКЛОНЕНИЯ =====================
    function getRussianPlural(number, one, few, many) {
        const n = Math.abs(number) % 100;
        const n1 = n % 10;
        if(n > 10 && n < 20) return many;
        if(n1 > 1 && n1 < 5) return few;
        if(n1 === 1) return one;
        return many;
    }

    // ===================== НАВИГАЦИЯ =====================
    navItems.forEach(item=>{
        item.addEventListener('click', function(e){
            e.preventDefault();
            const screen = this.getAttribute('data-screen');
            window.location.href = `${screen}.html`;
        });
    });

    init();
});



function loadDashboardData() {
    const subscriptions = JSON.parse(localStorage.getItem('truebill_subscriptions')) || [];
    const activeSubscriptions = subscriptions.filter(sub => sub.status === 'active');

    const monthlyExpenses = activeSubscriptions.reduce((total, sub) => {
        if(sub.period === 'month') total += parseFloat(sub.price);
        else if(sub.period === 'year') total += parseFloat(sub.price)/12;
        return total;
    }, 0);

    const monthlyExpensesElement = document.getElementById('monthlyExpenses');
    if(monthlyExpensesElement) monthlyExpensesElement.textContent = `₽${Math.round(monthlyExpenses)}`;
}


