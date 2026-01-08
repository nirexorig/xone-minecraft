// Эффект клика с Trail частицами
function createClickTrailEffect(x, y) {
    const particleCount = 12;
    const colors = ['#dc2626', '#ef4444', '#fca5a5'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'click-trail-particle';
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10000';
        particle.style.clipPath = 'polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)';
        particle.style.boxShadow = '0 0 10px ' + colors[Math.floor(Math.random() * colors.length)];
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let opacity = 1;
        let size = 8;
        let currentX = x;
        let currentY = y;
        
        function animate() {
            currentX += vx * 0.1;
            currentY += vy * 0.1 + 2; // гравитация
            opacity -= 0.02;
            size -= 0.1;
            
            if (opacity > 0 && size > 0) {
                particle.style.left = currentX + 'px';
                particle.style.top = currentY + 'px';
                particle.style.opacity = opacity;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        }
        
        requestAnimationFrame(animate);
    }
}

// Cursor Trail Effect
let cursorTrail = null;
let trailElements = [];
const trailLength = 15;

function initCursorTrail() {
    cursorTrail = document.querySelector('.cursor-trail');
    if (!cursorTrail) return;
    
    // Создаем несколько элементов для trail
    for (let i = 0; i < trailLength; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.opacity = (trailLength - i) / trailLength * 0.5;
        trail.style.transform = `scale(${(trailLength - i) / trailLength})`;
        trail.style.transition = `all ${0.1 * (i + 1)}s ease`;
        document.body.appendChild(trail);
        trailElements.push(trail);
    }
    
    let mouseX = 0;
    let mouseY = 0;
    let trailX = [];
    let trailY = [];
    
    // Инициализируем позиции
    for (let i = 0; i < trailLength; i++) {
        trailX[i] = 0;
        trailY[i] = 0;
    }
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateTrail() {
        let x = mouseX;
        let y = mouseY;
        
        trailElements.forEach((trail, index) => {
            trailX[index] += (x - trailX[index]) * 0.3;
            trailY[index] += (y - trailY[index]) * 0.3;
            
            trail.style.left = trailX[index] - 10 + 'px';
            trail.style.top = trailY[index] - 10 + 'px';
            
            x = trailX[index];
            y = trailY[index];
        });
        
        requestAnimationFrame(animateTrail);
    }
    
    animateTrail();
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    // Инициализируем cursor trail
    initCursorTrail();
    
    // Добавляем эффект клика на все интерактивные элементы
    const interactiveElements = document.querySelectorAll('button, .nav-link, a');
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            createClickTrailEffect(e.clientX, e.clientY);
        });
    });

    // Плавная прокрутка для навигации
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Добавляем эффект появления элементов при прокрутке
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем эффект к секциям
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.screenshot-section, .text-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});
