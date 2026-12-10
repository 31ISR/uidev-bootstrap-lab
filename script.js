// Скрипт для сайта ФотоСтудия (интерактивные улучшения)
document.addEventListener('DOMContentLoaded', function () {
    // 1. Плавная прокрутка по якорным ссылкам навигации
    const navLinks = document.querySelectorAll('.navbar-nav a.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const elementPosition = targetSection.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - navbarHeight - 20; // Отступ сверху
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Закрытие алерта через 5 секунд автоматически (Задание 4)
    const alertBox = document.querySelector('.alert');
    if (alertBox) {
        setTimeout(() => {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(alertBox);
            bsAlert.close();
        }, 5000); // Закроется через 5 секунд
    }

    // 3. Валидация формы обратной связи с кастомными сообщениями
    const form = document.querySelector('#contact form');
    if (form) {
        form.addEventListener('submit', function (e) {
            let isValid = true;
            
            // Проверяем поле Имя
            const nameInput = document.getElementById('name');
            if (nameInput.value.trim() === '') {
                showValidationError(nameInput, 'Пожалуйста, введите ваше имя.');
                isValid = false;
            } else {
                clearValidationError(nameInput);
            }

            // Проверяем поле Email
            const emailInput = document.getElementById('email');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value)) {
                showValidationError(emailInput, 'Введите корректный адрес электронной почты.');
                isValid = false;
            } else {
                clearValidationError(emailInput);
            }

            // Проверяем чекбокс согласия
            const agreeCheckbox = document.getElementById('agree');
            if (!agreeCheckbox.checked) {
                showValidationError(agreeCheckbox.parentNode, 'Вы должны согласиться с обработкой персональных данных.');
                isValid = false;
            } else {
                clearValidationError(agreeCheckbox.parentNode);
            }

            // Если форма не валидна — отменяем отправку
            if (!isValid) {
                e.preventDefault();
                // Прокручиваем к первой ошибке
                const firstError = form.querySelector('.is-invalid');
                if (firstError) {
                    firstError.focus();
                }
            } else {
                // Здесь можно добавить отправку данных на сервер (AJAX)
                e.preventDefault(); // Для демо-версии отменяем реальную отправку
                alert('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
                form.reset();
            }
        });
    }
});

// Вспомогательная функция для показа ошибки
function showValidationError(element, message) {
    // Добавляем класс ошибки Bootstrap
    element.classList.add('is-invalid');
    
    // Удаляем старую ошибку, если есть
    const existingFeedback = element.parentNode.querySelector('.invalid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Создаем новый блок с текстом ошибки
    const feedback = document.createElement('div');
    feedback.className = 'invalid-feedback';
    feedback.textContent = message;
    element.parentNode.appendChild(feedback);
}

// Вспомогательная функция для очистки ошибки
function clearValidationError(element) {
    element.classList.remove('is-invalid');
    const feedback = element.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.remove();
    }
}