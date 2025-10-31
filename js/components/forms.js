// Funcionalidades para formularios y botones CTA
function initForms() {
    // Manejo de botones CTA
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Aquí puedes agregar lógica para:
            // - Abrir modal de contacto
            // - Redirigir a WhatsApp
            // - Mostrar formulario
            handleCTAClick(this);
        });
    });
    
    // Inicializar formularios de contacto si existen
    initContactForms();
}

function handleCTAClick(button) {
    const buttonText = button.textContent.trim();
    
    switch(buttonText) {
        case 'Haz tu presupuesto':
        case 'AGENDAR UN LAVADO!':
            // Abrir modal de agendamiento
            showBookingModal();
            break;
        default:
            // si no coincide, fallback a WhatsApp
            openWhatsApp('Hola, me interesa solicitar un presupuesto para el lavado de mi auto.');
    }
}

/* --------------------- Modal de agendamiento --------------------- */
function showBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    // set focus to first input
    setTimeout(() => {
        const first = modal.querySelector('input[name="name"]');
        if (first) first.focus();
    }, 50);
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;
    modal.classList.add('hidden');
}

function initBookingForm() {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;

    // Close handlers (buttons and backdrop)
    modal.querySelectorAll('[data-close], .modal-close').forEach(el => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            closeBookingModal();
        });
    });

    modal.addEventListener('click', function(e) {
        if (e.target && e.target.dataset && e.target.dataset.close === 'true') {
            closeBookingModal();
        }
    });

    const form = document.getElementById('booking-form');
    const feedback = document.getElementById('booking-feedback');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        // validar campos requeridos
        const required = form.querySelectorAll('[required]');
        let ok = true;
        required.forEach(f => {
            if (!f.value.trim()) { f.classList.add('error'); ok = false; }
            else f.classList.remove('error');
        });
        if (!ok) {
            feedback.textContent = 'Por favor completa los campos obligatorios.';
            feedback.className = 'mt-4 p-3 rounded error';
            feedback.classList.remove('hidden');
            return;
        }

        // recolectar datos
        const data = {};
        new FormData(form).forEach((value, key) => { data[key] = value; });
        data.createdAt = new Date().toISOString();

        // guardar en localStorage (array)
        try {
            const key = 'eco_appointments';
            const existing = JSON.parse(localStorage.getItem(key) || '[]');
            existing.push(data);
            localStorage.setItem(key, JSON.stringify(existing));

            feedback.textContent = '¡Solicitud enviada! Nos comunicaremos contigo pronto.';
            feedback.className = 'mt-4 p-3 rounded success';
            feedback.classList.remove('hidden');

            // Enviar la solicitud también por WhatsApp al número del sitio
            try {
                const msgLines = [];
                msgLines.push('Solicitud de reserva - Eco Wash');
                msgLines.push('');
                msgLines.push(`Nombre: ${data.name || '-'} `);
                msgLines.push(`Teléfono: ${data.phone || '-'} `);
                if (data.email) msgLines.push(`Email: ${data.email}`);
                if (data.address) msgLines.push(`Dirección: ${data.address}`);
                msgLines.push('');
                msgLines.push('--- Información del vehículo ---');
                if (data.brand || data.model) msgLines.push(`Vehículo: ${data.brand || '-'} ${data.model || ''}`);
                if (data.year) msgLines.push(`Año: ${data.year}`);
                if (data.color) msgLines.push(`Color: ${data.color}`);
                if (data.type) msgLines.push(`Tipo: ${data.type}`);
                msgLines.push('');
                msgLines.push('--- Servicio solicitado ---');
                if (data.serviceType) msgLines.push(`Servicio: ${data.serviceType}`);
                if (data.date) msgLines.push(`Fecha: ${data.date}`);
                if (data.time) msgLines.push(`Hora: ${data.time}`);
                if (data.extras) msgLines.push(`Extras: ${data.extras}`);

                const finalMessage = msgLines.join('\n');
                // abrir WhatsApp en nueva pestaña con el mensaje (usa el número por defecto de la web)
                openWhatsApp(finalMessage);
            } catch (e) {
                console.warn('No se pudo abrir WhatsApp automáticamente:', e);
            }

            // limpiar formulario después de un momento y cerrar
            setTimeout(() => {
                form.reset();
                closeBookingModal();
            }, 1200);
        } catch (err) {
            console.error('Error guardando la solicitud', err);
            feedback.textContent = 'Ocurrió un error al guardar. Intenta de nuevo.';
            feedback.className = 'mt-4 p-3 rounded error';
            feedback.classList.remove('hidden');
        }
    });
}

function openWhatsApp(message, phoneNumber = '59178155785') {
    const encodedMessage = encodeURIComponent(message || '');
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

function initContactForms() {
    // Inicializar validación de formularios si existen
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Skip the booking modal form to avoid double handlers (handled by initBookingForm)
        if (form.id === 'booking-form') return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Validar y enviar formulario
            if (validateForm(this)) {
                submitForm(this);
            }
        });
    });
}

function validateForm(form) {
    // Lógica de validación de formularios
    let isValid = true;
    
    // Ejemplo de validación básica
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}

function submitForm(form) {
    // Lógica para enviar formulario
    console.log('Formulario enviado:', form);
    // Aquí puedes agregar AJAX fetch o similar
}

// Exportar funciones si se usa módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initForms, openWhatsApp };
}