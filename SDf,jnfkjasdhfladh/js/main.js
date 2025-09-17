document.addEventListener('DOMContentLoaded', function() {
    // Инициализация прелоадера
    initPreloader();
    
    // Инициализация навигации
    initNavigation();
    
    // Инициализация плавной прокрутки
    initSmoothScrolling();
    
    // Инициализация фильтрации портфолио
    initPortfolioFilter();
    
    // Инициализация анимации чисел
    initNumberAnimation();
    
    // Инициализация валидации формы
    initFormValidation();
    
    // Инициализация появления элементов при скролле
    initScrollAnimations();
});

// Прелоадер
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('spinner-hidden');
                setTimeout(() => {
                    preloader.remove();
                }, 500);
            }, 1000);
        });
    }
}

// Навигация
function initNavigation() {
    const header = document.querySelector('.header');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!header || !mobileMenuBtn || !navMenu) return;
    
    // Фиксация хедера при скролле
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Мобильное меню
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Блокировка скролла при открытом меню
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Закрытие меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Плавная прокрутка
function initSmoothScrolling() {
    const scrollLinks = document.querySelectorAll('[data-scroll-to], .nav-link');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('data-scroll-to') || this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

// Фильтрация портфолио
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (!filterBtns.length || !portfolioItems.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Фильтруем элементы
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Анимация чисел
function initNumberAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statNumbers.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(number => {
        observer.observe(number);
    });
}

function animateNumber(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 секунды
    const frameDuration = 1000 / 60; // 60 fps
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;
    
    const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentValue = Math.round(target * progress);
        
        element.textContent = currentValue;
        
        if (frame === totalFrames) {
            clearInterval(counter);
            element.textContent = target;
        }
    }, frameDuration);
}

// Валидация формы
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Валидация имени
        const nameInput = document.getElementById('name');
        const nameError = nameInput.nextElementSibling;
        
        if (!nameInput.value.trim()) {
            nameInput.parentElement.classList.add('error');
            nameError.textContent = 'Пожалуйста, введите ваше имя';
            isValid = false;
        } else {
            nameInput.parentElement.classList.remove('error');
        }
        
        // Валидация email
        const emailInput = document.getElementById('email');
        const emailError = emailInput.nextElementSibling;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailInput.value.trim()) {
            emailInput.parentElement.classList.add('error');
            emailError.textContent = 'Пожалуйста, введите ваш email';
            isValid = false;
        } else if (!emailRegex.test(emailInput.value)) {
            emailInput.parentElement.classList.add('error');
            emailError.textContent = 'Пожалуйста, введите корректный email';
            isValid = false;
        } else {
            emailInput.parentElement.classList.remove('error');
        }
        
        // Валидация сообщения
        const messageInput = document.getElementById('message');
        const messageError = messageInput.nextElementSibling;
        
        if (!messageInput.value.trim()) {
            messageInput.parentElement.classList.add('error');
            messageError.textContent = 'Пожалуйста, введите ваше сообщение';
            isValid = false;
        } else {
            messageInput.parentElement.classList.remove('error');
        }
        
        if (isValid) {
            // Здесь можно добавить отправку формы
            alert('Сообщение успешно отправлено!');
            contactForm.reset();
        }
    });
}

// Анимация появления при скролле
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (!fadeElements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Добавляем классы для анимации при скролле
document.querySelectorAll('.service-card, .portfolio-item, .about-text, .contact-info').forEach(element => {
    element.classList.add('fade-in');
});