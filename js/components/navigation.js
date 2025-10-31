// Funcionalidades de navegación
function initNavigation() {
    // Smooth scroll para enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navegación sticky (si se implementa)
    initStickyNav();
}

function initStickyNav() {
    const nav = document.querySelector('nav');
    const navOffset = nav.offsetTop;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > navOffset) {
            nav.classList.add('sticky-nav');
        } else {
            nav.classList.remove('sticky-nav');
        }
    });
}

// Exportar funciones si se usa módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initNavigation };
}