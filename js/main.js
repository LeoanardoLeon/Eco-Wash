// Archivo principal que carga los componentes
document.addEventListener('DOMContentLoaded', function() {
    // Cargar componentes HTML
    loadComponents();
    
    // Inicializar funcionalidades
    initNavigation();
    initForms();
    initAnimations();
    initComparison(); // <-- NUEVA LINEA
});

// Función para cargar componentes (actualizada)
function loadComponents() {
    const components = [
        { id: 'header-container', file: 'components/header.html' },
        { id: 'hero-container', file: 'components/hero.html' },
        { id: 'services-container', file: 'components/services.html' },
        { id: 'comparison-container', file: 'components/comparison.html' }, // <-- NUEVO
        { id: 'motor-wash-container', file: 'components/motor-wash.html' },
        { id: 'footer-container', file: 'components/footer.html' }
    ];
    
    components.forEach(component => {
        fetch(component.file)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Error loading ${component.file}: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                document.getElementById(component.id).innerHTML = data;
                // Inicializar comparación después de cargar el componente
                if (component.id === 'comparison-container') {
                    setTimeout(initComparison, 100);
                }
                // Inicializar formularios / CTAs después de cargar servicios
                if (component.id === 'services-container') {
                    // re-inicializar listeners que dependen del HTML inyectado
                    setTimeout(function() { initForms(); if (typeof initBookingForm === 'function') initBookingForm(); }, 120);
                }
            })
            .catch(error => {
                console.error('Error loading component:', error);
                document.getElementById(component.id).innerHTML = `
                    <div class="text-center py-8 text-red-500">
                        Error cargando el componente: ${component.file}
                    </div>
                `;
            });
    });
}