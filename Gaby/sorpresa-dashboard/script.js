// Configuración de fechas
const FECHA_INICIO = new Date('2025-09-06');
const FECHA_FINAL = new Date('2025-10-03'); // 3 de octubre 2025
const HOY = new Date();

// Pistas personalizadas para Gabriela
const pistas = [
    {
        titulo: "¡Bienvenida Gabriela! 💕",
        descripcion: "¡Hola amor! Esta es una sorpresa especial diseñada para ti. Cada 2 días se desbloqueará una nueva pista que te revelará poco a poco lo que tengo preparado. ¡Prepárate para una aventura increíble!",
        fecha: "7 de Septiembre 2025"
    },
    {
        titulo: "El Destino Secreto",
        descripcion: "Nuestra aventura será en un lugar muy especial... ¡en  Miraflores , cerca al parque Kennedy! Un lugar perfecto para crear recuerdos inolvidables juntos.",
        fecha: "9 de Septiembre 2025"
    },
    {
        titulo: "Fecha Especial",
        descripcion: "Marca tu calendario: será los días 3 y 4. ¡Dos días completos para nosotros! , necesitaras una mochila",
        fecha: "11 de Septiembre 2025"
    },
    {
        titulo: "¿Qué Llevar?",
        descripcion: "Puedes ir con cualquier ropa casual que te haga sentir cómoda y hermosa. Lo importante es que te sientas tú misma , no olvides llevar DNI.",
        fecha: "13 de Septiembre 2025"
    },
    {
        titulo: "Para Dormir",
          descripcion: "Escucharemos música que nos conecte . Nuestra playlist especial preparada para nosotros.",
        fecha: "15 de Septiembre 2025"
    },
    {
        titulo: "La Hora Perfecta",
        descripcion: "Todo comenzara a las 5 de la tarde , tienes que ser puntal ",
        fecha: "17 de Septiembre 2025"
    },
    {
        titulo: "Experiencia Gastronómica",
        descripcion: "Comeremos algo delicioso juntos. Podras escoger lo que quieras",
        fecha: "20 de Septiembre 2025"
    },
    {
        titulo: "Melodías de Amor",
        descripcion: "Habra un video sobre nosotros , algo corto pero signifcativo",
        fecha: "22 de Septiembre 2025"
    },
    {
        titulo: "Momentos",
        descripcion: "Tendremos tiempo para conversar, reír, mirarnos a los ojos y simplemente disfrutar de nuestra ",
        fecha: "24 de Septiembre 2025"
    },
    {
        titulo: "Actividades Sorpresa",
       descripcion: "Quieres una pista? , busca don rosalino -miraflores en maps,  el lugar esta cerca de ahi.",
        fecha: "26 de Septiembre 2025"
    },
    {
        titulo: "Relajación Total",
        descripcion: "Lleva ropa de cambio , especialmente para dormir",
        fecha: "28 de Septiembre 2025"
    },
    {
        titulo: "Casi listo",
        descripcion: "No me recogeras en el trabajo , te enviare el lugar a donde tendras que ir en la siguiente pista , te la enviare por whatsapp",
        fecha: "30 de Septiembre 2025"
    },
     {
        titulo: "El Gran Reveal",
        descripcion: "Asi es , es un aribnb y nos quedaremos hasta el dia siguiente 1pm , espero verte ahi , TE AMO MUCHO ",
        fecha: "02 de Octubre 2025"
    }
];

// Variables globales
let currentStep = 'clues';
let audioEnabled = true;
let developerMode = false; // Cambiar a false para producción

// Función para calcular cuántas pistas deben estar desbloqueadas automáticamente
function calcularPistasDesbloqueadas() {
    const fechaInicio = new Date('2025-09-06T19:00:00'); // 6 de septiembre 2025 a las 7 PM
    const ahora = new Date();
    
    // Para testing: simular que estamos en 9 de septiembre 2025 a las 8 PM
    // const ahora = new Date('2025-09-09T20:00:00');
    
    // Si no ha pasado la fecha de inicio, ninguna pista disponible
    if (ahora < fechaInicio) {
        return 0;
    }
    
    // Calcular cuántos períodos de 2 días han pasado desde la fecha de inicio
    const tiempoTranscurrido = ahora - fechaInicio;
    const diasTranscurridos = tiempoTranscurrido / (1000 * 60 * 60 * 24);
    const periodosCompletos = Math.floor(diasTranscurridos / 2);
    
    // La primera pista se desbloquea cuando llega la fecha de inicio (6 sept)
    // Luego cada 2 días se desbloquea una más
    return Math.min(1 + periodosCompletos, pistas.length);
}

// Función para calcular cuándo se desbloquea la siguiente pista
function calcularTiempoParaSiguientePista() {
    const pistasDisponibles = calcularPistasDesbloqueadas();
    
    // Si ya todas las pistas están desbloqueadas
    if (pistasDisponibles >= pistas.length) {
        return null;
    }
    
    const fechaInicio = new Date('2025-09-06T19:00:00');
    const siguientePistaNumero = pistasDisponibles + 1;
    const diasHastaSiguiente = (siguientePistaNumero - 1) * 2;
    
    const fechaSiguientePista = new Date(fechaInicio);
    fechaSiguientePista.setDate(fechaSiguientePista.getDate() + diasHastaSiguiente);
    
    return fechaSiguientePista;
}
// Sistema de sonidos
const sounds = {
    click: () => playTone(800, 100),
    unlock: () => playTone(1000, 200),
    success: () => {
        playTone(800, 100);
        setTimeout(() => playTone(1000, 100), 100);
        setTimeout(() => playTone(1200, 200), 200);
    },
    hover: () => playTone(600, 50)
};

function playTone(frequency, duration) {
    if (!audioEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (e) {
        console.log('Audio no disponible');
    }
}

// Sistema de partículas
function createParticle(type = 'heart') {
    const particle = document.createElement('div');
    particle.className = `particle ${type}-particle`;
    
    if (type === 'heart') {
        particle.innerHTML = '<i data-lucide="heart"></i>';
    } else if (type === 'star') {
        particle.innerHTML = '<i data-lucide="star"></i>';
        particle.className = `particle icon-particle`;
    } else if (type === 'sparkle') {
        // Mantener sparkles como puntos dorados
    }
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 3 + 5) + 's';
    particle.style.animationDelay = Math.random() * 2 + 's';
    
    document.getElementById('particlesContainer').appendChild(particle);
    
    // Inicializar iconos de Lucide
    if (type === 'heart' || type === 'star') {
        lucide.createIcons();
    }
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 8000);
}

// Loading screen
function showLoading() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Mostrar la animación de loading por 3 segundos
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        startParticleSystem();
    }, 3000);
}

function startParticleSystem() {
    // Crear partículas periódicamente
    setInterval(() => {
        if (Math.random() < 0.3) {
            createParticle('heart');
        }
        if (Math.random() < 0.2) {
            createParticle('star');
        }
        if (Math.random() < 0.15) {
            createParticle('sparkle');
        }
    }, 2000);
}

// Modal de éxito
function showSuccessModal(message) {
    const modal = document.getElementById('successModal');
    document.getElementById('modalMessage').textContent = message;
    modal.classList.add('show');
    sounds.success();
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
    sounds.click();
}

// Funciones de cálculo actualizadas
function pistasDesbloqueadas() {
    // Devolver las pistas que están automáticamente desbloqueadas por tiempo
    return calcularPistasDesbloqueadas();
}

function esPistaDesbloqueada(indicePista) {
    // Verificar si una pista específica está desbloqueada (índice basado en 0)
    return indicePista < calcularPistasDesbloqueadas();
}

function diasTranscurridos() {
    const diff = HOY - FECHA_INICIO;
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

function diasTotales() {
    const diff = FECHA_FINAL - FECHA_INICIO;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function calcularProgreso() {
    const transcurridos = diasTranscurridos();
    const totales = diasTotales();
    return Math.min(100, (transcurridos / totales) * 100);
}

function formatearFecha(fecha) {
    const opciones = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-ES', opciones);
}

function calcularTiempoRestante() {
    const now = new Date();
    const target = new Date('2025-10-03T00:00:00'); // Cambiado a 2025
    const diff = target - now;
    
    if (diff <= 0) {
        return { dias: 0, horas: 0, minutos: 0, segundos: 0 };
    }
    
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diff % (1000 * 60)) / 1000);
    
    return { dias, horas, minutos, segundos };
}

// Funciones de navegación
function switchStep(stepName) {
    // Ocultar todos los pasos
    document.querySelectorAll('.step-content').forEach(step => {
        step.classList.remove('active');
    });
    
    // Mostrar el paso seleccionado
    document.getElementById(`step-${stepName}`).classList.add('active');
    
    // Actualizar navegación sidebar
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`.nav-item[data-step="${stepName}"]`).classList.add('active');
    
    // Actualizar navegación móvil
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`.mobile-nav-item[data-step="${stepName}"]`).classList.add('active');
    
    // Actualizar título
    updatePageTitle(stepName);
    currentStep = stepName;
}

function updatePageTitle(stepName) {
    const titles = {
        clues: 'Pistas Desbloqueadas',
        overview: 'Dashboard de Sorpresa',
        countdown: 'Cuenta Regresiva Final'
    };
    
    const subtitles = {
        clues: 'Descubre las pistas paso a paso',
        overview: 'Una experiencia especial diseñada con amor',
        countdown: 'El momento especial se acerca'
    };
    
    document.getElementById('page-title').textContent = titles[stepName];
    document.getElementById('page-subtitle').textContent = subtitles[stepName];
}

// Funciones de inicialización
function initOverview() {
    // Actualizar estadísticas en el nuevo formato
    document.getElementById('days-count-display').textContent = diasTranscurridos();
    document.getElementById('clues-unlocked-display').textContent = pistasDesbloqueadas();
    document.getElementById('progress-percent-display').textContent = Math.round(calcularProgreso()) + '%';
    document.getElementById('days-progress').textContent = `${diasTranscurridos()} días en proceso`;
    
    // Agregar progreso visual de pistas como camino
    updateProgressPath();
}

function updateProgressPath() {
    const progressPathContainer = document.querySelector('.progress-path');
    if (!progressPathContainer) return;
    
    const pistasDesbloqueadasCount = pistasDesbloqueadas();
    const totalPistas = pistas.length;
    
    progressPathContainer.innerHTML = `
        <div class="progress-path-header">
            <h3>🗺️ Tu Camino de Descubrimiento</h3>
            <p>Pista ${pistasDesbloqueadasCount} de ${totalPistas} desbloqueadas</p>
        </div>
        <div class="progress-path-visual">
            ${Array.from({ length: totalPistas }, (_, index) => {
                const pistaNum = index + 1;
                const isCompleted = index < pistasDesbloqueadasCount;
                const isCurrent = index === pistasDesbloqueadasCount - 1;
                
                return `
                    <div class="path-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}">
                        <div class="path-circle">
                            ${isCompleted ? '✓' : pistaNum}
                        </div>
                        <div class="path-label">Pista ${pistaNum}</div>
                        ${index < totalPistas - 1 ? '<div class="path-connector"></div>' : ''}
                    </div>
                `;
            }).join('')}
        </div>
        <div class="progress-summary">
            <p>¡Vas súper bien! Has descubierto ${Math.round((pistasDesbloqueadasCount / totalPistas) * 100)}% del camino 💕</p>
        </div>
    `;
}

function initClues() {
    const cluesContainer = document.getElementById('clues-container');
    
    // Agregar contador para la siguiente pista
    const siguientePistaFecha = calcularTiempoParaSiguientePista();
    let contadorHTML = '';
    
    if (siguientePistaFecha) {
        contadorHTML = `
            <div class="siguiente-pista-contador">
                <h3><i data-lucide="clock"></i> Próxima Pista</h3>
                <p>La siguiente pista estará disponible en:</p>
                <div class="contador-tiempo" id="contador-siguiente-pista"></div>
            </div>
        `;
    }
    
    cluesContainer.innerHTML = contadorHTML;
    
    const desbloqueadas = pistasDesbloqueadas();
    
    pistas.forEach((pista, index) => {
        const isUnlocked = esPistaDesbloqueada(index);
        
        const clueCard = document.createElement('div');
        clueCard.className = `clue-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        
        // Las pistas bloqueadas responden al click con información
        if (!isUnlocked) {
            clueCard.addEventListener('click', () => {
                sounds.click();
                const fechaSiguiente = calcularTiempoParaSiguientePista();
                if (fechaSiguiente && index === desbloqueadas) {
                    // Esta es la próxima pista a desbloquearse
                    const ahora = new Date();
                    const tiempoRestante = fechaSiguiente - ahora;
                    const dias = Math.floor(tiempoRestante / (1000 * 60 * 60 * 24));
                    const horas = Math.floor((tiempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    showSuccessModal(`🔒 Esta pista se desbloqueará automáticamente en ${dias} días y ${horas} horas a las 7:00 PM`);
                } else {
                    // Pista que se desbloqueará más adelante
                    const pistaNumero = index + 1;
                    const fechaInicio = new Date('2025-09-06T19:00:00');
                    const diasParaEsta = (index) * 2; // Primera pista no tiene delay
                    const fechaEsta = new Date(fechaInicio);
                    fechaEsta.setDate(fechaEsta.getDate() + diasParaEsta);
                    
                    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                    const fechaFormateada = fechaEsta.toLocaleDateString('es-ES', opciones);
                    
                    showSuccessModal(`🔒 Esta pista #${pistaNumero} se desbloqueará automáticamente el ${fechaFormateada} a las 7:00 PM`);
                }
            });
        }
        
        let iconoEstado = '';
        let statusText = '';
        
        if (isUnlocked) {
            iconoEstado = '<i data-lucide="unlock" class="estado-icono unlocked"></i>';
            statusText = 'Desbloqueada';
        } else {
            iconoEstado = '<i data-lucide="lock" class="estado-icono locked"></i>';
            statusText = 'Bloqueada';
        }
        
        clueCard.innerHTML = `
            <div class="clue-header">
                <div class="clue-number">
                    ${iconoEstado}
                    Pista #${index + 1}
                </div>
                <div class="clue-status ${isUnlocked ? 'unlocked' : 'locked'}">
                    ${statusText}
                </div>
            </div>
            <h3 class="clue-title">${isUnlocked ? pista.titulo : '****** ******'}</h3>
            <div class="clue-content">
                ${isUnlocked ? pista.descripcion : 'Esta pista se desbloqueará automáticamente cuando llegue su momento. ¡Ten paciencia! 🔒'}
            </div>
            <div class="clue-footer">
                <span class="clue-date">${isUnlocked ? pista.fecha : 'Fecha oculta'}</span>
            </div>
        `;
        
        cluesContainer.appendChild(clueCard);
    });
    
    // Inicializar contador si existe
    if (siguientePistaFecha) {
        actualizarContadorSiguientePista();
        setInterval(actualizarContadorSiguientePista, 1000);
    }
}

// Función para actualizar el contador de la siguiente pista
function actualizarContadorSiguientePista() {
    const contadorElement = document.getElementById('contador-siguiente-pista');
    if (!contadorElement) return;
    
    const siguientePistaFecha = calcularTiempoParaSiguientePista();
    if (!siguientePistaFecha) {
        contadorElement.innerHTML = '<p>¡Todas las pistas están desbloqueadas! 🎉</p>';
        return;
    }
    
    const ahora = new Date();
    const tiempoRestante = siguientePistaFecha - ahora;
    
    if (tiempoRestante <= 0) {
        // Es hora de actualizar las pistas
        initClues();
        initOverview();
        return;
    }
    
    const dias = Math.floor(tiempoRestante / (1000 * 60 * 60 * 24));
    const horas = Math.floor((tiempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((tiempoRestante % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((tiempoRestante % (1000 * 60)) / 1000);
    
    contadorElement.innerHTML = `
        <div class="tiempo-restante">
            <div class="tiempo-unidad">
                <span class="numero">${dias}</span>
                <span class="etiqueta">Días</span>
            </div>
            <div class="tiempo-unidad">
                <span class="numero">${horas}</span>
                <span class="etiqueta">Horas</span>
            </div>
            <div class="tiempo-unidad">
                <span class="numero">${minutos}</span>
                <span class="etiqueta">Min</span>
            </div>
            <div class="tiempo-unidad">
                <span class="numero">${segundos}</span>
                <span class="etiqueta">Seg</span>
            </div>
        </div>
        <p class="mensaje-contador">Las pistas se desbloquean automáticamente a las 7:00 PM</p>
    `;
}

function initCountdown() {
    const countdownContainer = document.getElementById('final-countdown');
    
    function updateCountdown() {
        const tiempo = calcularTiempoRestante();
        const diasTranscurridosValue = diasTranscurridos();
        
        countdownContainer.innerHTML = `
            <div class="countdown-unit">
                <div class="countdown-number">${tiempo.dias}</div>
                <div class="countdown-label">Días</div>
            </div>
            <div class="countdown-unit">
                <div class="countdown-number">${tiempo.horas}</div>
                <div class="countdown-label">Horas</div>
            </div>
            <div class="countdown-unit">
                <div class="countdown-number">${tiempo.minutos}</div>
                <div class="countdown-label">Minutos</div>
            </div>
            <div class="countdown-unit">
                <div class="countdown-number">${tiempo.segundos}</div>
                <div class="countdown-label">Segundos</div>
            </div>
        `;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Tour guiado personalizado para Gabriela
function startTour() {
    // Detectar si es móvil
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Tour simplificado para móviles
        introJs().setOptions({
            nextLabel: 'Siguiente',
            prevLabel: 'Anterior',
            doneLabel: '¡Listo! 💕',
            exitOnEsc: true,
            exitOnOverlayClick: false,
            showStepNumbers: true,
            showProgress: true,
            disableInteraction: true,
            overlayOpacity: 0.6,
            steps: [
                {
                    intro: "¡Hola Gabriela! 💕 Bienvenida a tu Dashboard de Sorpresas especial. Aquí descubrirás paso a paso lo que he preparado para ti."
                },
                {
                    element: '.mobile-nav',
                    intro: "En la navegación inferior puedes cambiar entre las diferentes secciones: Pistas, Resumen y Cuenta Regresiva.",
                    position: 'top'
                },
                {
                    element: '.clue-card',
                    intro: "Las pistas se desbloquean automáticamente cada 2 días. ¡Cada una revela un detalle especial de nuestra aventura!",
                    position: 'top'
                },
                {
                    intro: "¡Perfecto! Ya estás lista para descubrir todas las sorpresas. Las pistas se irán desbloqueando automáticamente. ¡Disfruta el viaje! 🎉"
                }
            ]
        }).start();
    } else {
        // Tour original para escritorio
        introJs().setOptions({
            nextLabel: 'Siguiente ➤',
            prevLabel: '⬅ Anterior',
            doneLabel: '¡Perfecto! 💕',
            exitOnEsc: true,
            exitOnOverlayClick: false,
            showStepNumbers: false,
            showProgress: true,
            disableInteraction: true,
            overlayOpacity: 0.7
        }).start();
    }
}

// Función principal de inicialización
function init() {
    // Cargar progreso guardado
    const saved = localStorage.getItem('pistasDesbloqueadas');
    if (saved) {
        pistasDesbloqueadasCount = parseInt(saved);
    }
    
    // Configurar fecha actual
    document.getElementById('current-date').textContent = formatearFecha(HOY);
    
    // Configurar navegación con sonidos (sidebar y móvil)
    document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(item => {
        item.addEventListener('mouseenter', () => sounds.hover());
        item.addEventListener('click', () => {
            sounds.click();
            const step = item.dataset.step;
            switchStep(step);
            
            // Reinicializar el contenido del paso
            switch(step) {
                case 'clues':
                    initClues();
                    break;
                case 'overview':
                    initOverview();
                    break;
                case 'countdown':
                    initCountdown();
                    break;
            }
        });
    });
    
    // Inicializar paso inicial (Pistas)
    initClues();
    
    // Inicializar iconos de Lucide
    lucide.createIcons();
    
    // Mostrar tour automáticamente SOLO la primera vez
    const hasSeenTour = localStorage.getItem('gabriela_has_seen_tour');
    if (!hasSeenTour) {
        setTimeout(() => {
            startTour();
            localStorage.setItem('gabriela_has_seen_tour', 'true');
        }, 2500); // Esperar 2.5 segundos después de cargar
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    showLoading();
    setTimeout(init, 2000); // Esperar a que termine la animación de loading
});

// Actualizar cada minuto
setInterval(() => {
    const nuevaFecha = new Date();
    if (nuevaFecha.getDate() !== HOY.getDate()) {
        location.reload();
    }
}, 60000);
