// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Изменение навигации при скролле
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Обработка формы
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');
            const formMessage = document.getElementById('form-message');
            
            // Показать индикатор загрузки
            btnText.classList.add('d-none');
            btnLoader.classList.remove('d-none');
            
            // Симуляция отправки (замените на реальный fetch)
            setTimeout(() => {
                // Успешная отправка
                formMessage.textContent = 'Сообщение отправлено! Мы скоро свяжемся с вами.';
                formMessage.className = 'alert alert-success';
                formMessage.classList.remove('d-none');
                
                // Сброс формы
                contactForm.reset();
                
                // Скрыть индикатор загрузки
                btnText.classList.remove('d-none');
                btnLoader.classList.add('d-none');
                
                // Скрыть сообщение через 5 секунд
                setTimeout(() => {
                    formMessage.classList.add('d-none');
                }, 5000);
            }, 2000);
        });
    }
    
    // Кнопка Fab
    const contactFab = document.getElementById('contactFab');
    if (contactFab) {
        contactFab.addEventListener('click', function() {
            document.querySelector('#contacts').scrollIntoView({ behavior: 'smooth' });
        });
    }
});