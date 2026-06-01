// ========================================
// Variables Globales
// ========================================
const storyData = {
    'ben-drowned': {
        title: 'Ben Drowned',
        category: '👾 Videojuegos Haunted',
        author: 'Alexander D. Hall',
        date: '2010',
        content: `
            <p>Hace mucho tiempo compré una copia de The Legend of Zelda: Majora's Mask en una venta de garaje. El cartucho tenía una etiqueta roja con la palabra "BEN" escrita en ella.</p>
            
            <p>Cuando lo inserté en mi Nintendo 64, el juego se cargó normalmente, pero algo estaba mal. El menú de inicio mostraba el logo de Zelda, pero la música sonaba distorsionada y aterradora.</p>
            
            <blockquote>
                "You shouldn't have done that..." (No deberías haber hecho eso...)
            </blockquote>
            
            <p>El juego comenzó a hacer cosas imposibles. Cada vez que jugaba, veía a un Elegy of Emptiness corriendo hacia mí, y en el fondo se escuchaba una voz susurrando mi nombre.</p>
            
            <p>Los intentos de apagar el juego no funcionaban. El cartucho se negaba a eyectarse. Noches enteras pasé viendo cómo la maldición se hacía más fuerte, más real, hasta que...</p>
        `
    },
    'jeff-killer': {
        title: 'Jeff the Killer',
        category: '🔪 Asesinos Urbanos',
        author: 'Anónimo',
        date: '2008',
        content: `
            <p>Mi nombre es Jeff. Hace años era un chico normal, pero un accidente cambió todo. Fui quemado por completo, y en el hospital los doctores se sorprendieron de que sobreviviera.</p>
            
            <p>Cuando recuperé la conciencia, corrí al espejo. Mi cara ya no era humana. La piel quemada y despellejada, sin párpados, sin nariz. Comencé a reír sin control.</p>
            
            <blockquote>
                "¿Por qué estás sonriendo?" preguntó una enfermera horrorizada.
            </blockquote>
            
            <p>Esa noche, me escapé del hospital. Pasé meses en las sombras, observando familias mientras dormían. Escuchaba sus respiraciones, veía sus rostros pacíficos.</p>
            
            <p>Una noche, entré a una casa. Una familia dormía sin saber que alguien los observaba en la oscuridad. Cuando llegué a la habitación del niño, él despertó.</p>
            
            <p>"¿Quién eres?" preguntó asustado.</p>
            
            <p>"Shhhhh... Go to sleep..." (Calla... vete a dormir...)</p>
        `
    },
    'slenderman': {
        title: 'Slenderman',
        category: '👤 Entidades Sobrenaturales',
        author: 'Community Creation',
        date: '2009',
        content: `
            <p>Hay algo en el bosque. Algo que no debería existir en nuestro mundo conocido.</p>
            
            <p>Su nombre es Slenderman. Es alto, excesivamente alto, vestido con un traje negro impecable. Pero lo más aterrador es que no tiene cara. Donde debería estar su cabeza, solo hay un óvalo blanco y vacío.</p>
            
            <blockquote>
                "He watches. He waits. He takes those who see him for too long."
            </blockquote>
            
            <p>Nadie sabe exactamente qué es Slenderman. Algunos dicen que es un ser interdimensional. Otros creen que es una entidad antigua que acecha a la humanidad desde el principio de los tiempos.</p>
            
            <p>Lo que sí sabemos es que quienes lo ven comienzan a notar cambios extraños. Primero los dolores de cabeza. Luego los mareos. Y finalmente, la desaparición.</p>
            
            <p>Las autoridades nunca encuentran cuerpos. Solo notas garabateadas repetidamente: "HE COMES" (ÉL VIENE), "HE FOLLOWS" (ÉL SIGUE).</p>
        `
    },
    'russian-sleep': {
        title: 'The Russian Sleep Experiment',
        category: '🧪 Experimentos Científicos',
        author: 'Anónimo',
        date: '2010',
        content: `
            <p>En 1940, en la era Estalinista de la Unión Soviética, un grupo de científicos rusos llevó a cabo un experimento inhumano en una institución secreta.</p>
            
            <p>Su objetivo: descubrir si el cuerpo humano podía existir sin sueño. Para ello, utilizaron estimulantes psicoactivos y métodos de privación forzada.</p>
            
            <p>Al principio, todo parecía normal. Los cinco prisioneros soportaban la falta de sueño con efectos secundarios menores.</p>
            
            <blockquote>
                "Día 5: Los sujetos comienzan a mostrar signos de psicosis. Rasguños constantes en las paredes..."
            </blockquote>
            
            <p>Pero después del noveno día, algo terrible sucedió. Sus cuerpos comenzaron a cambiar. La piel se estiró. Los ojos se dilataron permanentemente. Sus bocas se abrieron más de lo que debería ser humanamente posible.</p>
            
            <p>Los investigadores notaron que los sujetos ya no querían dormir. Querían continuar despiertos. Pedían que se les mantuvier despiertos, como si algo interno los obligara a mantenerse conscientes.</p>
            
            <p>El experimento fue cancelado décadas después, pero las cintas nunca fueron destruidas...</p>
        `
    },
    'eyeless-jack': {
        title: 'Eyeless Jack',
        category: '👁️ Criaturas Obscuras',
        author: 'Anónimo',
        date: '2010',
        content: `
            <p>Escuché a algo arrastrándose en mi techo la primera vez hace tres semanas. Era alrededor de las 3 de la mañana.</p>
            
            <p>Me ignoro durante dos semanas. Pensé que era solo un mapache o algún otro animal. Pero el sonido continuaba, noche tras noche. Algo se movía sobre mi cabeza, solo arriba de mi dormitorio.</p>
            
            <p>Luego llegó la noche en que todo cambió. Me despertó con un dolor agudo en mi espalda. Cuando me moví, sentí que algo frío se alejaba.</p>
            
            <blockquote>
                "En el espejo, vi a la criatura. Azul, sin ojos, solo dos agujeros negros donde deberían estar. Sonrió."
            </blockquote>
            
            <p>Llamé a la ambulancia. En el hospital, los doctores estaban confundidos. Me faltaba un riñón. Simplemente no estaba allí.</p>
            
            <p>Esa noche volví a casa. No podía permitirme quedarme en el hospital. Cuando entré a mi dormitorio, vi una nota en mi almohada:</p>
            
            <p>"Gracias por la comida. Volveré pronto por el otro."</p>
        `
    },
    'smile-jpg': {
        title: 'Smile.jpg',
        category: '📷 Imágenes Malditas',
        author: 'Anónimo',
        date: '2008',
        content: `
            <p>Alguien subió la imagen a 4chan en 2003. Una foto simple de una cara sonriendo. Solo eso.</p>
            
            <p>Pero algo estaba mal con esa sonrisa. No era natural. La boca se extendía demasiado lejos, los ojos eran demasiado grandes, y la expresión transmitía una alegría enfermiza.</p>
            
            <p>El archivo se llamaba "SMILE.jpg" sin más descripción.</p>
            
            <blockquote>
                "Una vez que la ves, no puedes dejar de sonreír."
            </blockquote>
            
            <p>Durante semanas, los usuarios que descargaban la imagen reportaban cambios extraños. Sus caras dolían. Sus mandíbulas se sentían tensas. Y no podían dejar de sonreír.</p>
            
            <p>Pasaban días sonriendo sin poder controlarlo. La sonrisa no se iba. Dormían sonriendo. Comían sonriendo. La sonrisa se hacía cada vez más grande, más antinatural.</p>
            
            <p>Algunos usuarios reportaron que sus mejillas comenzaban a rasguñarse desde dentro, como si algo intentara salir desde la piel.</p>
            
            <p>La imagen fue eliminada de internet hace años. Pero aún existen copias. Y cada vez que alguien las encuentra y las ve...</p>
        `
    }
};

// ========================================
// Funciones de Utilidad
// ========================================

/**
 * Obtiene el ID de la historia desde la URL
 */
function getStoryIdFromUrl() {
    const hash = window.location.hash.substring(1);
    return hash || null;
}

/**
 * Obtiene los datos de una historia
 */
function getStoryData(storyId) {
    return storyData[storyId] || null;
}

/**
 * Renderiza una historia en la página
 */
function renderStory(storyId) {
    const story = getStoryData(storyId);
    
    if (!story) {
        console.error('Historia no encontrada:', storyId);
        return;
    }

    const container = document.querySelector('main .container');
    if (!container) return;

    // Limpiar contenido previo
    const existingStory = container.querySelector('.story-detail');
    if (existingStory) {
        existingStory.remove();
    }

    // Crear elemento de historia
    const storyElement = document.createElement('div');
    storyElement.className = 'story-detail';
    storyElement.innerHTML = `
        <h2>${story.title}</h2>
        <div class="story-meta">
            <p><strong>Categoría:</strong> ${story.category}</p>
            <p><strong>Autor:</strong> ${story.author}</p>
            <p><strong>Año:</strong> ${story.date}</p>
        </div>
        ${story.content}
        <div style="margin-top: 2rem;">
            <a href="stories.html" class="btn-secondary">Volver a Historias</a>
        </div>
    `;

    container.appendChild(storyElement);
}

// ========================================
// Manejo de Eventos
// ========================================

/**
 * Maneja el cambio de URL con hash
 */
window.addEventListener('hashchange', () => {
    const storyId = getStoryIdFromUrl();
    if (storyId) {
        renderStory(storyId);
    }
});

/**
 * Carga la historia cuando se carga la página
 */
document.addEventListener('DOMContentLoaded', () => {
    const storyId = getStoryIdFromUrl();
    if (storyId) {
        renderStory(storyId);
    }

    // Agregar efectos de animación a las tarjetas
    animateStoryCards();

    // Agregar validación a formularios
    setupFormValidation();
});

// ========================================
// Efectos de Animación
// ========================================

/**
 * Anima las tarjetas de historias al cargar
 */
function animateStoryCards() {
    const cards = document.querySelectorAll('.story-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

/**
 * Efecto de brillo en el hero
 */
function addHeroGlowEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    hero.addEventListener('mousemove', (e) => {
        const x = e.clientX - hero.getBoundingClientRect().left;
        const y = e.clientY - hero.getBoundingClientRect().top;
        
        hero.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px,
                rgba(211, 47, 47, 0.1) 0%,
                transparent 50%
            ),
            linear-gradient(135deg, var(--primary-dark) 0%, var(--secondary-dark) 100%)
        `;
    });

    hero.addEventListener('mouseleave', () => {
        hero.style.background = 'linear-gradient(135deg, var(--primary-dark) 0%, var(--secondary-dark) 100%)';
    });
}

// ========================================
// Validación de Formularios
// ========================================

/**
 * Configura la validación de formularios
 */
function setupFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validación básica
        if (!data.name || !data.email || !data.message) {
            showNotification('Por favor completa todos los campos', 'error');
            return;
        }

        // Validación de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Por favor ingresa un email válido', 'error');
            return;
        }

        // Simular envío
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        setTimeout(() => {
            showNotification('¡Mensaje enviado exitosamente!', 'success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Mensaje';
        }, 1500);
    });
}

// ========================================
// Notificaciones
// ========================================

/**
 * Muestra una notificación en pantalla
 */
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    // Eliminar después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Estilos de Animación CSS (inyectados)
// ========================================

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.5;
        }
    }

    .pulse {
        animation: pulse 2s infinite;
    }
`;

document.head.appendChild(styleSheet);

// ========================================
// Inicialización
// ========================================

// Agregar efecto de brillo al hero cuando esté disponible
window.addEventListener('load', () => {
    addHeroGlowEffect();
});

// Exportar funciones para uso externo si es necesario
window.creepypasta = {
    renderStory,
    getStoryData,
    showNotification,
    storyData
};