// Configuración y variables globales
const TYPING_SPEED = 100;
const FULL_NAME = "José Elías González Ozuna";

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupIntersectionObserver();
    setupSkillBars();
    typeWriterEffect();
});

// Efecto de escritura para el nombre
function typeWriterEffect() {
    const nameElement = document.getElementById('nameTitle');
    if (!nameElement) return;
    
    let index = 0;
    nameElement.textContent = '';
    
    function type() {
        if (index < FULL_NAME.length) {
            nameElement.textContent += FULL_NAME.charAt(index);
            index++;
            setTimeout(type, TYPING_SPEED);
        }
    }
    
    // Iniciar después de un pequeño delay
    setTimeout(type, 1000);
}

// Configurar observador de intersección para animaciones scroll
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animar barras de habilidades cuando la sección sea visible
                if (entry.target.dataset.section === 'habilidades') {
                    animateSkillBars();
                }
            }
        });
    }, observerOptions);

    // Observar todas las secciones
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Configurar las barras de habilidades
function setupSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        // Guardar el ancho objetivo
        const targetWidth = bar.dataset.width;
        bar.style.width = '0%';
        bar.setAttribute('data-target', targetWidth);
    });
}

// Animar las barras de habilidades
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const targetWidth = bar.getAttribute('data-target');
            bar.style.width = targetWidth + '%';
        }, index * 200);
    });
}

// Inicializar animaciones adicionales
function initializeAnimations() {
    // Animación de las tarjetas al hacer hover
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto parallax sutil en elementos flotantes
    setupParallaxEffect();
    
    // Animación de elementos al scroll
    setupScrollAnimations();
}

// Configurar efecto parallax para elementos flotantes
function setupParallaxEffect() {
    const floatingElements = document.querySelectorAll('.floating-circle');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        floatingElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = scrolled * speed;
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Configurar animaciones adicionales al scroll
function setupScrollAnimations() {
    let ticking = false;
    
    function updateAnimations() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax en el header
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = `translateY(${rate}px)`;
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    });
}

// Función para descargar CV
function downloadCV() {
    // Aquí puedes implementar la descarga real del CV
    // Por ahora, mostraremos una alerta
    alert('Funcionalidad de descarga del CV - Implementar según necesidades');
    
    // Ejemplo de implementación real:
    // const link = document.createElement('a');
    // link.href = 'path/to/cv.pdf';
    // link.download = 'Jose_Elias_Gonzalez_CV.pdf';
    // link.click();
}

// Función para animar elementos al aparecer
function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .soft-skill-item');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
}

// Agregar evento de scroll para animaciones adicionales
window.addEventListener('scroll', animateOnScroll);

// Función de utilidad para debounce
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        
        const callNow = immediate && !timeout;
        
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        
        if (callNow) func.apply(context, args);
    };
}

// Optimizar eventos de scroll y resize
const debouncedScrollHandler = debounce(() => {
    setupParallaxEffect();
}, 10);

const debouncedResizeHandler = debounce(() => {
    // Recalcular animaciones si es necesario
    setupIntersectionObserver();
}, 250);

window.addEventListener('scroll', debouncedScrollHandler);
window.addEventListener('resize', debouncedResizeHandler);

// Función para smooth scroll (opcional)
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Agregar funcionalidad de navegación suave si tienes enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        smoothScrollTo(target);
    });
});