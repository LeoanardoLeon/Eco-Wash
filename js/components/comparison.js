// Funcionalidad para la galería de comparación antes/después
function initComparison() {
    const sliders = document.querySelectorAll('.slider');
    
    sliders.forEach(slider => {
        const container = slider.parentElement;
        const afterImg = container.querySelector('.image-after');
        let isDragging = false;
        
        function moveSlider(e) {
            if (!isDragging) return;
            
            const containerRect = container.getBoundingClientRect();
            let x;
            
            // Determinar la posición según el tipo de evento
            if (e.type.includes('touch')) {
                x = e.touches[0].clientX - containerRect.left;
            } else {
                x = e.clientX - containerRect.left;
            }
            
            // Limitar el movimiento dentro del contenedor
            x = Math.max(0, Math.min(x, containerRect.width));
            
            // Actualizar posición del slider y ancho de la imagen
            slider.style.left = x + 'px';
            afterImg.style.width = x + 'px';
            
            // Efecto visual durante el arrastre
            slider.style.background = 'linear-gradient(to bottom, #ef4444, #dc2626)';
        }
        
        function stopDragging() {
            isDragging = false;
            slider.style.background = 'linear-gradient(to bottom, #dc2626, #991b1b)';
        }
        
        // Eventos de mouse
        slider.addEventListener('mousedown', function() {
            isDragging = true;
            slider.style.cursor = 'grabbing';
        });
        
        document.addEventListener('mouseup', stopDragging);
        document.addEventListener('mousemove', moveSlider);
        
        // Eventos táctiles
        slider.addEventListener('touchstart', function(e) {
            e.preventDefault();
            isDragging = true;
        });
        
        document.addEventListener('touchend', stopDragging);
        document.addEventListener('touchmove', function(e) {
            if (!isDragging) return;
            e.preventDefault();
            moveSlider(e);
        });
        
        // Efectos hover
        slider.addEventListener('mouseenter', function() {
            if (!isDragging) {
                this.style.background = 'linear-gradient(to bottom, #ef4444, #dc2626)';
            }
        });
        
        slider.addEventListener('mouseleave', function() {
            if (!isDragging) {
                this.style.background = 'linear-gradient(to bottom, #dc2626, #991b1b)';
            }
        });
        
        // Inicializar posición central
        const containerRect = container.getBoundingClientRect();
        const initialX = containerRect.width / 2;
        slider.style.left = initialX + 'px';
        afterImg.style.width = initialX + 'px';
    });
}

// Exportar para uso modular
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initComparison };
}