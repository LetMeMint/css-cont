// script.js - минимальный JavaScript для управления интерактивными элементами

document.addEventListener('DOMContentLoaded', function() {
    
    // ====== АНИМИРОВАННОЕ МЕНЮ ======
    const menuToggle = document.getElementById('menuToggle');
    const mainMenu = document.getElementById('mainMenu');
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainMenu.classList.toggle('active');
    });
    
    // Закрытие меню при клике на ссылку
    const menuLinks = document.querySelectorAll('.menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            mainMenu.classList.remove('active');
        });
    });
    
    // ====== СЛАЙДЕР ======
    const sliderTrack = document.getElementById('sliderTrack');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const sliderDots = document.getElementById('sliderDots');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Создание точек для слайдера
    function createDots() {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.dataset.index = i;
            dot.addEventListener('click', function() {
                goToSlide(parseInt(this.dataset.index));
            });
            sliderDots.appendChild(dot);
        }
    }
    
    // Переход к конкретному слайду
    function goToSlide(slideIndex) {
        // Скрываем текущий слайд
        slides[currentSlide].classList.remove('active');
        document.querySelectorAll('.slider-dot')[currentSlide].classList.remove('active');
        
        // Обновляем текущий слайд
        currentSlide = slideIndex;
        
        // Показываем новый слайд
        slides[currentSlide].classList.add('active');
        document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
        
        // Перемещаем трек слайдера
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // Следующий слайд
    function nextSlide() {
        let newIndex = currentSlide + 1;
        if (newIndex >= totalSlides) newIndex = 0;
        goToSlide(newIndex);
    }
    
    // Предыдущий слайд
    function prevSlide() {
        let newIndex = currentSlide - 1;
        if (newIndex < 0) newIndex = totalSlides - 1;
        goToSlide(newIndex);
    }
    
    // Автопереключение слайдов
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Остановка автопереключения при наведении на слайдер
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // Инициализация слайдера
    createDots();
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // ====== УПРАВЛЕНИЕ АНИМАЦИЯМИ ======
    const playAllBtn = document.getElementById('playAll');
    const pauseAllBtn = document.getElementById('pauseAll');
    const resetAllBtn = document.getElementById('resetAll');
    const animatedElements = document.querySelectorAll('.card, .interactive-btn, .logo');
    
    playAllBtn.addEventListener('click', function() {
        animatedElements.forEach(el => {
            el.style.animationPlayState = 'running';
        });
        // Запускаем анимацию логотипа
        document.querySelector('.logo-circle').style.animation = 'rotate 3s linear infinite';
    });
    
    pauseAllBtn.addEventListener('click', function() {
        animatedElements.forEach(el => {
            el.style.animationPlayState = 'paused';
        });
        document.querySelector('.logo-circle').style.animationPlayState = 'paused';
    });
    
    resetAllBtn.addEventListener('click', function() {
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            void el.offsetWidth; // Триггер перерисовки
            el.style.animation = null;
        });
        document.querySelector('.logo-circle').style.animation = null;
    });
    
    // ====== МОДАЛЬНОЕ ОКНО ======
    const modal = document.getElementById('infoModal');
    const closeModal = document.querySelector('.close-modal');
    const logoContainer = document.querySelector('.logo-container');
    
    // Открытие модального окна при клике на логотип
    logoContainer.addEventListener('click', function() {
        modal.style.display = 'flex';
    });
    
    // Закрытие модального окна
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Закрытие при клике вне модального окна
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // ====== АНИМАЦИЯ ПРИ СКРОЛЛЕ ======
    const fadeElements = document.querySelectorAll('.card, .section-title, .section-subtitle');
    
    function checkScroll() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    }
    
    // Проверка при загрузке и скролле
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Проверка при загрузке
    
    // ====== ИНТЕРАКТИВНЫЕ ЭФФЕКТЫ ДЛЯ КНОПОК ======
    const interactiveBtns = document.querySelectorAll('.interactive-btn');
    
    interactiveBtns.forEach(btn => {
        // Эффект волны при клике
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 1000);
        });
    });
    
    // Добавление стилей для эффекта волны
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.7);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ====== ИНТЕРАКТИВНЫЙ ТЕКСТ ГЕРОЯ ======
    const titleWords = document.querySelectorAll('.title-word');
    
    titleWords.forEach((word, index) => {
        // Задержка для появления каждого слова
        word.style.animationDelay = `${index * 0.3}s`;
        word.classList.add('fade-in');
        
        // Эффект при наведении на слово
        word.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.color = '#6c63ff';
        });
        
        word.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.color = '';
        });
    });
});
