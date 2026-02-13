document.addEventListener('DOMContentLoaded', function() {
    // Основные инициализации
    initBurgerMenu();
    initHeaderScroll();
    initSmoothScroll();
    initForm();
    initReveal();
    initTeamTabs(); // Вкладки команды
    
    // Эффекты только для ПК
    if (window.innerWidth > 768) {
        initCustomCursor();
        if (typeof particlesJS !== 'undefined') initParticles();
    }
    
    // Аккордеон ТОЛЬКО на мобилках и ТОЛЬКО одна версия!
    if (window.innerWidth <= 768) {
        initPlayersAccordion();
    }
    
    setupExitLogic();
});

// ===== ВКЛАДКИ КОМАНДЫ =====
function initTeamTabs() {
    const tabBtns = document.querySelectorAll('.team-tabs .tab-btn');
    const teamGrids = document.querySelectorAll('.team-grid');
    
    if (tabBtns.length === 0) return;
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            teamGrids.forEach(grid => {
                grid.classList.remove('active');
            });
            
            const targetId = this.dataset.team + '-team';
            const activeGrid = document.getElementById(targetId);
            if (activeGrid) {
                activeGrid.classList.add('active');
            }
        });
    });
}

// ===== БУРГЕР МЕНЮ =====
function initBurgerMenu() {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('nav');
    if (!burger || !nav) return;

    burger.onclick = function(e) {
        e.stopPropagation();
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    };

    nav.querySelectorAll('a').forEach(link => {
        link.onclick = () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        };
    });
}

// ===== ХЕДЕР =====
function initHeaderScroll() {
    const header = document.getElementById('main-header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });
}

// ===== КАСТОМНЫЙ КУРСОР =====
function initCustomCursor() {
    const cursor = document.getElementById('cs-cursor');
    const glow = document.getElementById('cursor-glow');
    if (!cursor || !glow) return;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
}

// ===== ЧАСТИЦЫ =====
function initParticles() {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 30 },
            "color": { "value": "#ff7b00" },
            "opacity": { "value": 0.2 },
            "size": { "value": 2 },
            "line_linked": { "enable": true, "distance": 150, "color": "#ff7b00", "opacity": 0.1 },
            "move": { "enable": true, "speed": 1 }
        },
        "interactivity": { "events": { "onhover": { "enable": false } } },
        "retina_detect": false
    });
}

// ===== ПЛАВНЫЙ СКРОЛЛ =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
            }
        });
    });
}

// ===== REVEAL АНИМАЦИИ =====
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const check = () => {
        reveals.forEach(r => {
            if (r.getBoundingClientRect().top < window.innerHeight - 100) r.classList.add('active');
        });
    };
    window.addEventListener('scroll', check);
    check();
}

function initForm() {
    const form = document.getElementById('academyForm');
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            
            // Собираем данные
            const formData = new FormData(form);
            const text = `
🔥 <b>НОВАЯ ЗАЯВКА В АКАДЕМИЮ</b> 🔥
👤 <b>Ник:</b> ${formData.get('nick')}
📈 <b>ELO:</b> ${formData.get('elo')}
🎂 <b>Возраст:</b> ${formData.get('age')}
📱 <b>Связь:</b> ${formData.get('contact_type')} - ${formData.get('contact')}
🎯 <b>Кому:</b> ${formData.get('recipient')}
📝 <b>Сообщение:</b> ${formData.get('message')}
            `;

            const token = 'ТВОЙ_ТОКЕН_БОТА';
            const chatId = 'ТВОЙ_CHAT_ID';
            const url = `https://api.telegram.org/bot${token}/sendMessage`;

            fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                    parse_mode: 'HTML'
                })
            })
            .then(() => {
                document.getElementById('academyForm').style.display = 'none';
                document.getElementById('formSuccess').style.display = 'block';
            })
            .catch((err) => alert('Ошибка отправки: ' + err));
        };
    }
}

// ===== АККОРДЕОН ДЛЯ МОБИЛОК - ЕДИНСТВЕННАЯ ВЕРСИЯ =====
function initPlayersAccordion() {
    const cards = document.querySelectorAll('.player-card');
    if (!cards.length) return;

    cards.forEach(card => {
        // Убеждаемся, что на мобилке карточка видна
        card.style.opacity = "1";
        card.style.display = "block";
        
        // Добавляем компактный заголовок, если его нет
        if (!card.querySelector('.player-compact-header')) {
            const nickname = card.querySelector('.player-nickname')?.textContent || 'Игрок';
            const role = card.querySelector('.player-role')?.textContent || 'Player';
            const imgSrc = card.querySelector('.player-main-image')?.src || '2.webp';
            
            const compactHeader = document.createElement('div');
            compactHeader.className = 'player-compact-header';
            compactHeader.innerHTML = `
                <div class="player-compact-info">
                    <div class="player-avatar">
                        <img src="${imgSrc}" alt="${nickname}">
                    </div>
                    <div class="player-compact-details">
                        <h4>${nickname}</h4>
                        <span class="role">${role}</span>
                    </div>
                </div>
                <div class="expand-indicator">
                    <i class="fas fa-chevron-down"></i>
                </div>
            `;
            
            card.prepend(compactHeader);
        }
        
        // Убираем старый обработчик и вешаем новый
        card.onclick = function(e) {
            // Если кликнули по ссылке - НЕ закрываем и НЕ открываем, просто пропускаем
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return; // Полностью пропускаем, ссылка работает нормально
            }
            
            // Если кликнули по кнопке профиля
            if (e.target.closest('.view-profile')) {
                return;
            }
            
            const isExpanded = this.classList.contains('expanded');
            
            // Закрываем все карточки
            document.querySelectorAll('.player-card').forEach(c => {
                c.classList.remove('expanded');
            });
            
            // Открываем текущую, если она была закрыта
            if (!isExpanded) {
                this.classList.add('expanded');
            }
            
            e.stopPropagation();
        };
    });
}

// ===== УНИВЕРСАЛЬНЫЙ ВЫХОД =====
function setupExitLogic() {
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllOverlays();
        }
    });

    function closeAllOverlays() {
        const nav = document.querySelector('nav');
        const burger = document.querySelector('.burger');
        const modals = document.querySelectorAll('.modal, .cart-overlay, .shop-container');

        if (nav) nav.classList.remove('active');
        if (burger) burger.classList.remove('active');
        modals.forEach(m => m.classList.remove('active'));
        
        document.body.style.overflow = '';
    }
    
    window.closeAllOverlays = closeAllOverlays;
}
// ===== ЛАЗЕРНЫЕ БЛИКИ: ТРЕКИНГ МЫШИ =====
function initGlossyEffects() {
    // Выбираем все карточки для эффекта
    const cards = document.querySelectorAll('.player-card, .product-card, .trener-card, .psychologist-card');
    
    if (cards.length === 0) return;
    
    cards.forEach(card => {
        // Создаем элементы бликов, если их нет
        if (!card.querySelector('.glossy-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'glossy-overlay';
            card.appendChild(overlay);
        }
        
        if (!card.querySelector('.glossy-line')) {
            const line = document.createElement('div');
            line.className = 'glossy-line';
            card.appendChild(line);
        }
        
        if (!card.querySelector('.glossy-sparkles')) {
            const sparkles = document.createElement('div');
            sparkles.className = 'glossy-sparkles';
            card.appendChild(sparkles);
        }
    });
    
    // Только для ПК
    if (window.innerWidth > 768) {
        // Основной трекинг мыши
        document.addEventListener('mousemove', function(e) {
            const target = e.target.closest('.player-card, .product-card, .trener-card, .psychologist-card');
            
            if (target) {
                const glossyLine = target.querySelector('.glossy-line');
                const glossyOverlay = target.querySelector('.glossy-overlay');
                
                if (glossyLine) {
                    const rect = target.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    
                    // Позиционируем лазерную точку
                    glossyLine.style.left = e.clientX - rect.left + 'px';
                    glossyStyle = 'px';
                    glossyLine.style.top = e.clientY - rect.top + 'px';
                    
                    // Поворачиваем оверлей в зависимости от позиции мыши
                    if (glossyOverlay) {
                        glossyOverlay.style.background = `radial-gradient(
                            circle at ${x}% ${y}%,
                            rgba(255, 255, 255, 0.4) 0%,
                            rgba(255, 255, 255, 0.2) 30%,
                            rgba(255, 123, 0, 0.1) 60%,
                            transparent 80%
                        )`;
                    }
                }
            }
        });
        
        // Эффект "перелива" при входе мыши
        cards.forEach(card => {
            card.addEventListener('mouseenter', function(e) {
                const line = this.querySelector('.glossy-line');
                const overlay = this.querySelector('.glossy-overlay');
                const sparkles = this.querySelector('.glossy-sparkles');
                
                if (line) {
                    const rect = this.getBoundingClientRect();
                    line.style.left = e.clientX - rect.left + 'px';
                    line.style.top = e.clientY - rect.top + 'px';
                    line.style.animation = 'none';
                    line.offsetHeight;
                    line.style.animation = 'glowPulse 2s infinite';
                }
                
                if (overlay) {
                    overlay.style.opacity = '0.7';
                }
                
                if (sparkles) {
                    sparkles.style.opacity = '0.5';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                const line = this.querySelector('.glossy-line');
                const overlay = this.querySelector('.glossy-overlay');
                const sparkles = this.querySelector('.glossy-sparkles');
                
                if (line) {
                    line.style.opacity = '0';
                    line.style.animation = 'none';
                }
                
                if (overlay) {
                    overlay.style.opacity = '0';
                }
                
                if (sparkles) {
                    sparkles.style.opacity = '0';
                }
            });
        });
    }
}

// Добавляем CSS-анимацию для пульсации блика
const style = document.createElement('style');
style.textContent = `
    @keyframes glowPulse {
        0% { opacity: 0.8; transform: translate(-50%, -50%) scale(0.8); }
        50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        100% { opacity: 0.8; transform: translate(-50%, -50%) scale(0.8); }
    }
`;
document.head.appendChild(style);

// Вызываем в DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // ... остальной код ...
    initGlossyEffects();
});
// ===== 3D TILT + ЛАЗЕРНЫЕ БЛИКИ =====
function initTiltGlossy() {
    const cards = document.querySelectorAll('.player-card, .product-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            // Плавный 3D-наклон
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            this.style.transition = 'transform 0.1s ease';
            
            // Обновляем позицию блика
            const glossyLine = this.querySelector('.glossy-line');
            if (glossyLine) {
                glossyLine.style.left = x + 'px';
                glossyLine.style.top = y + 'px';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            this.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });
}

// Добавь вызов в DOMContentLoaded
// initTiltGlossy();

// ===== LIVE TIMELINE: ЭМУЛЯЦИЯ РЕАЛЬНЫХ СОБЫТИЙ =====
function initLiveTimeline() {
    const feed = document.getElementById('timelineFeed');
    if (!feed) return;
    
    // Библиотека событий
    const events = [
        {
            type: 'scrim',
            icon: 'fa-solid fa-crosshairs',
            title: 'Пракк против ex-PRO',
            desc: 'ZAPPOLSKY сделал 3 клатча подряд',
            tag: 'ТРЕНИРОВКА'
        },
        {
            type: 'rankup',
            icon: 'fa-solid fa-arrow-up',
            title: 'LAZERSACRED +300 ELO',
            desc: 'Выиграл 8 матчей подряд на Faceit',
            tag: 'РЕЙТИНГ'
        },
        {
            type: 'merch',
            icon: 'fa-solid fa-cart-shopping',
            title: 'Новая коллекция мерча',
            desc: 'Ограниченная серия уже в магазине',
            tag: 'МАГАЗИН'
        },
        {
            type: 'coach',
            icon: 'fa-solid fa-chalkboard-user',
            title: 'VETERAN провел разбор',
            desc: 'Разобрано 5 демок игроков академии',
            tag: 'ТРЕНЕР'
        },
        {
            type: 'psycho',
            icon: 'fa-solid fa-brain',
            title: 'Сессия с психологом',
            desc: 'MEDITATION: работа над тильтами',
            tag: 'МЕНТАЛКА'
        },
        {
            type: 'tournament',
            icon: 'fa-solid fa-trophy',
            title: 'Регистрация на турнир',
            desc: 'ESL Challenger: подана заявка',
            tag: 'ТУРНИР'
        }
    ];
    
    // Функция добавления события
    function addEvent() {
        const event = events[Math.floor(Math.random() * events.length)];
        const time = new Date();
        const timeString = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`;
        
        const eventElement = document.createElement('div');
        eventElement.className = 'timeline-item';
        eventElement.innerHTML = `
            <span class="timeline-time">${timeString}</span>
            <div class="timeline-icon">
                <i class="${event.icon}"></i>
            </div>
            <div class="timeline-content">
                <div class="timeline-title">${event.title}</div>
                <div class="timeline-desc">${event.desc}</div>
            </div>
            <span class="timeline-tag">${event.tag}</span>
        `;
        
        // Удаляем лоадер если есть
        const loader = feed.querySelector('.timeline-loader');
        if (loader) loader.remove();
        
        // Добавляем в начало
        feed.prepend(eventElement);
        
        // Ограничиваем количество
        if (feed.children.length > 10) {
            feed.removeChild(feed.lastChild);
        }
        
        // Анимация
        eventElement.style.opacity = '0';
        eventElement.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            eventElement.style.opacity = '1';
            eventElement.style.transform = 'translateX(0)';
        }, 10);
    }
    
    // Добавляем стартовые события
    for (let i = 0; i < 5; i++) {
        setTimeout(() => addEvent(), i * 100);
    }
    
    // Каждые 15 секунд новое событие
    setInterval(addEvent, 15000);
}

// Вызов
document.addEventListener('DOMContentLoaded', function() {
    initLiveTimeline();
});

// ===== ДИНАМИЧЕСКИЕ ЧАСТИЦЫ С ПАРАЛЛАКСОМ =====
function initDynamicParticles() {
    if (typeof particlesJS === 'undefined') return;
    
    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 120,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": ["#ff7b00", "#ff5500", "#ffffff"]
            },
            "shape": {
                "type": ["circle", "triangle"],
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                }
            },
            "opacity": {
                "value": 0.5,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 2,
                    "size_min": 0.5,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#ff7b00",
                "opacity": 0.2,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 2,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": true,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "repulse"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "repulse": {
                    "distance": 100,
                    "duration": 0.4
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });
    
    // Параллакс эффект при движении мыши
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const particles = document.getElementById('particles-js');
            if (particles) {
                const x = (e.clientX / window.innerWidth - 0.5) * 20;
                const y = (e.clientY / window.innerHeight - 0.5) * 20;
                particles.style.transform = `translate(${x}px, ${y}px)`;
            }
        });
    }
}

// ===== TELEGRAM ФОРМА - ЗАЩИЩЕННАЯ ОТПРАВКА =====
const TELEGRAM_BOT_TOKEN = '7956651959:AAFk3m2UYc39rH6jq0wW2gLvXxYzZq5s8Q'; // ТОКЕН БОТА
const TELEGRAM_CHAT_ID = '817943489'; // ТВОЙ ЛИЧНЫЙ ID

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('academyForm');
    if (!form) return;
    
    // Защита от дублей
    let isSubmitting = false;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Блокируем повторную отправку
        if (isSubmitting) return;
        
        // Получаем данные
        const nick = document.getElementById('nick')?.value.trim();
        const elo = document.getElementById('elo')?.value.trim();
        const age = document.getElementById('age')?.value.trim();
        const contact = document.getElementById('contact')?.value.trim();
        const role = document.getElementById('role')?.value || 'Не указана';
        const message = document.getElementById('message')?.value.trim() || '-';
        
        // ВАЛИДАЦИЯ
        if (!nick || !elo || !age || !contact) {
            showFormMessage('❌ Заполни все обязательные поля!', 'error');
            return;
        }
        
        if (nick.length < 3 || nick.length > 20) {
            showFormMessage('❌ Никнейм от 3 до 20 символов', 'error');
            return;
        }
        
        if (elo < 1500 || elo > 3500) {
            showFormMessage('❌ ELO должен быть от 1500 до 3500', 'error');
            return;
        }
        
        if (age < 14 || age > 35) {
            showFormMessage('❌ Возраст от 14 до 35 лет', 'error');
            return;
        }
        
        // Блокируем кнопку
        isSubmitting = true;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
        submitBtn.disabled = true;
        
        // Формируем сообщение
        const ip = await getIP();
        const time = new Date().toLocaleString('ru-RU', {
            timeZone: 'Europe/Moscow',
            hour12: false
        });
        
        const text = `
🎮 <b>НОВАЯ ЗАЯВКА В CY ACADEMY!</b>

👤 <b>Никнейм:</b> ${escapeHTML(nick)}
🎯 <b>Faceit ELO:</b> ${elo}
📅 <b>Возраст:</b> ${age}
📱 <b>Контакт:</b> ${escapeHTML(contact)}
🎮 <b>Роль:</b> ${escapeHTML(role)}
💬 <b>Сообщение:</b> ${escapeHTML(message)}

🌐 <b>IP:</b> ${ip}
⏰ <b>Время:</b> ${time}
🆔 <b>ID:</b> ${generateShortId()}
        `;
        
        try {
            // Отправка в Telegram
            const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: text,
                    parse_mode: 'HTML',
                    disable_web_page_preview: true
                })
            });
            
            const data = await response.json();
            
            if (data.ok) {
                // УСПЕХ
                form.style.display = 'none';
                document.getElementById('formSuccess').style.display = 'block';
                
                // Конфетти
                if (typeof confetti === 'function') {
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                }
                
                // Сохраняем в историю
                saveToHistory({ nick, elo, age, contact, role, message, time, ip });
                
            } else {
                throw new Error(data.description);
            }
            
        } catch (error) {
            console.error('Telegram error:', error);
            showFormMessage('❌ Ошибка отправки. Попробуй еще раз!', 'error');
            
            // Возвращаем кнопку
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            isSubmitting = false;
        }
    });
    
    // ===== ПОЛУЧАЕМ IP АДРЕС =====
    async function getIP() {
        try {
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            return data.ip;
        } catch {
            return 'Не определен';
        }
    }
    
    // ===== ГЕНЕРАЦИЯ КОРОТКОГО ID =====
    function generateShortId() {
        return Math.random().toString(36).substring(2, 8).toUpperCase();
    }
    
    // ===== ЗАЩИТА ОТ XSS =====
    function escapeHTML(str) {
        return String(str).replace(/[&<>"]/g, function(c) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;'
            }[c];
        });
    }
    
    // ===== ПОКАЗ СООБЩЕНИЙ =====
    function showFormMessage(msg, type) {
        const status = document.getElementById('formStatus');
        if (status) {
            status.textContent = msg;
            status.className = 'form-status ' + type;
            status.style.display = 'block';
            
            setTimeout(() => {
                status.style.display = 'none';
            }, 5000);
        } else {
            alert(msg);
        }
    }
    
    // ===== СОХРАНЕНИЕ В ИСТОРИЮ =====
    function saveToHistory(data) {
        let history = JSON.parse(localStorage.getItem('cy_history') || '[]');
        history.unshift({
            ...data,
            id: generateShortId(),
            timestamp: Date.now()
        });
        
        // Храним последние 20 заявок
        if (history.length > 20) history.pop();
        localStorage.setItem('cy_history', JSON.stringify(history));
        
        // Обновляем счетчик
        let counter = parseInt(localStorage.getItem('cy_counter') || '47');
        counter++;
        localStorage.setItem('cy_counter', counter);
        
        // Обновляем виджет
        updateLiveStats(data);
    }
    
    // ===== ОБНОВЛЕНИЕ ВИДЖЕТА =====
    function updateLiveStats(data) {
        const widget = document.getElementById('liveStats');
        if (widget) {
            widget.innerHTML = `
                <div class="live-notification">
                    <i class="fas fa-bolt"></i>
                    <span>🔥 Только что: <strong>${escapeHTML(data.nick)}</strong> (${data.elo} ELO)</span>
                </div>
            `;
        }
        
        // Обновляем счетчик на странице
        document.querySelectorAll('.application-counter').forEach(el => {
            el.textContent = localStorage.getItem('cy_counter') || '47';
        });
    }
});

// ===== ИНИЦИАЛИЗАЦИЯ СЧЕТЧИКА =====
if (!localStorage.getItem('cy_counter')) {
    localStorage.setItem('cy_counter', '47');
}

// ===== АНИМИРОВАННЫЕ ВКЛАДКИ КОМАНДЫ (УЛУЧШЕННАЯ ВЕРСИЯ) =====
function initAnimatedTabs() {
    const tabBtns = document.querySelectorAll('.team-tabs .tab-btn');
    const teamGrids = document.querySelectorAll('.team-grid');
    
    if (tabBtns.length === 0) return;
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Деактивируем все кнопки
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.style.transform = '';
            });
            
            // Активируем текущую кнопку с анимацией
            this.classList.add('active');
            this.style.transform = 'scale(0.95)';
            setTimeout(() => this.style.transform = 'scale(1)', 200);
            
            // Прячем все гриды с задержкой
            teamGrids.forEach(grid => {
                grid.classList.remove('active');
            });
            
            // Показываем нужный грид
            const targetId = this.dataset.team + '-team';
            const activeGrid = document.getElementById(targetId);
            
            setTimeout(() => {
                if (activeGrid) {
                    activeGrid.classList.add('active');
                }
            }, 50);
        });
    });
}

// Вызови в DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // ... твой существующий код ...
    initAnimatedTabs(); // Добавь это
});