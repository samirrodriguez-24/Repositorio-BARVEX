const CATALOGO_BARBERIAS = {
    "The Gentleman's Cut": {
        nombre: "The Gentleman's Cut",
        direccion: 'Av. Principal 234, Centro',
        horario: 'Lun-Sáb 09:00 - 20:00',
        rating: '★★★★★ 4.9',
        imagen: 'Imagenes/barberia1.jpg',
        descripcion: 'Barbería tradicional y contemporánea especializada en cortes clásicos, desvanecidos de precisión y rituales completos de barba.',
        servicios: [
            { id: 1, nombre: 'Corte Clásico', precio: 25000, duracion: 30 },
            { id: 2, nombre: 'Degradado (Fade) + Barba', precio: 38000, duracion: 45 },
            { id: 3, nombre: 'Ritual de Barba Premium', precio: 22000, duracion: 30 },
            { id: 4, nombre: 'Corte Ejecutivo + Cejas', precio: 32000, duracion: 40 }
        ],
        barberos: [
            { nombre: 'Andrés Gómez', especialidad: 'Degradados y Barba', turno: '09:00 - 19:00' },
            { nombre: 'Mateo Silva', especialidad: 'Fade y Perfilado', turno: '09:00 - 18:00' },
            { nombre: 'Carlos Mendoza', especialidad: 'Corte Clásico', turno: '10:00 - 20:00' }
        ],
        horas: ['09:00', '10:00', '11:30', '14:00', '15:30', '17:00']
    },
    'Black & Sharp': {
        nombre: 'Black & Sharp',
        direccion: 'Calle Reforma 89, Polanco',
        horario: 'Mar-Dom 10:00 - 21:00',
        rating: '★★★★★ 4.8',
        imagen: 'Imagenes/barberia2.jpg',
        descripcion: 'Estilo urbano y cuidado masculino con atención personalizada, productos premium y ambiente moderno.',
        servicios: [
            { id: 5, nombre: 'Skin Fade', precio: 28000, duracion: 35 },
            { id: 6, nombre: 'Corte + Diseño de Líneas', precio: 34000, duracion: 45 },
            { id: 7, nombre: 'Arreglo de Barba y Vapor', precio: 24000, duracion: 30 }
        ],
        barberos: [
            { nombre: 'Carlos Mendoza', especialidad: 'Corte Clásico y Diseño', turno: '10:00 - 21:00' },
            { nombre: 'Andrés Gómez', especialidad: 'Skin Fade y Barba', turno: '11:00 - 20:00' }
        ],
        horas: ['10:00', '11:30', '13:00', '15:00', '16:30', '18:30']
    },

    'Royal Blade Barber': {
        nombre: 'Royal Blade Barber',
        direccion: 'Blvd. Insurgentes 512, Roma',
        horario: 'Lun-Vie 09:00 - 19:00',
        rating: '★★★★★ 4.9',
        imagen: 'Imagenes/barberia3.jpg',
        descripcion: 'Atención clásica, masaje capilar relajante y perfilado de barba con toalla caliente.',
        servicios: [
            { id: 8, nombre: 'Corte + Masaje Capilar', precio: 30000, duracion: 35 },
            { id: 9, nombre: 'Arreglo de Barba Clásico', precio: 22000, duracion: 30 }
        ],
        barberos: [
            { nombre: 'Mateo Silva', especialidad: 'Fade y Perfilado', turno: '09:00 - 19:00' },
            { nombre: 'Andrés Gómez', especialidad: 'Corte y Barba', turno: '09:00 - 18:00' }
        ],
        horas: ['09:00', '10:30', '12:00', '14:30', '16:00', '17:30']
    },
    'Crown & Razor': {
        nombre: 'Crown & Razor',
        direccion: 'Av. Chapultepec 178, Condesa',
        horario: 'Lun-Sáb 10:00 - 20:00',
        rating: '★★★★★ 4.7',
        imagen: 'Imagenes/barberia4.jpg',
        descripcion: 'Tendencias modernas, coloración capilar masculina y asesoría de imagen.',
        servicios: [
            { id: 10, nombre: 'Corte Moderno + Estilo', precio: 33000, duracion: 40 },
            { id: 11, nombre: 'Coloración y Perfilado', precio: 45000, duracion: 60 }
        ],
        barberos: [
            { nombre: 'Carlos Mendoza', especialidad: 'Corte Moderno y Color', turno: '10:00 - 20:00' },
            { nombre: 'Mateo Silva', especialidad: 'Acabados y Barba', turno: '10:00 - 19:00' }
        ],
        horas: ['10:00', '11:30', '14:00', '15:30', '17:00', '18:30']
    }
};

let barberiaActiva = null;
let servicioElegido = null;
let barberoElegido = null;
let horaElegida = null;

function formatoCOP(valor) {
    return '$' + Number(valor).toLocaleString('es-CO');
}

function obtenerBarberiaDesdeURL() {
    const params = new URLSearchParams(window.location.search);
    const sedeParam = params.get('sede');
    if (sedeParam && CATALOGO_BARBERIAS[sedeParam]) {
        return CATALOGO_BARBERIAS[sedeParam];
    }
    return CATALOGO_BARBERIAS["The Gentleman's Cut"];
}

function renderizarInformacionBarberia() {
    document.getElementById('nombreBarberiaDetalle').textContent = barberiaActiva.nombre;
    document.getElementById('direccionBarberiaDetalle').textContent = `📍 ${barberiaActiva.direccion}`;
    document.getElementById('horarioBarberiaDetalle').textContent = `🕒 ${barberiaActiva.horario}`;
    document.getElementById('ratingBarberiaDetalle').textContent = barberiaActiva.rating;
    document.getElementById('descripcionBarberiaDetalle').textContent = barberiaActiva.descripcion;

    const img = document.getElementById('imgBarberiaDetalle');
    img.src = barberiaActiva.imagen;
    img.alt = barberiaActiva.nombre;
}

function renderizarServiciosReserva() {
    const grid = document.getElementById('gridServiciosReserva');
    grid.innerHTML = '';

    barberiaActiva.servicios.forEach((serv, index) => {
        const card = document.createElement('div');
        card.className = 'service-option-card';
        if (index === 0) {
            card.classList.add('selected');
            servicioElegido = serv;
        }

        card.onclick = () => {
            document.querySelectorAll('.service-option-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            servicioElegido = serv;
            actualizarResumen();
        };

        card.innerHTML = `
            <div class="service-option-top">
                <h3>${serv.nombre}</h3>
                <span class="service-option-price">${formatoCOP(serv.precio)}</span>
            </div>
            <p class="service-option-meta">⏱️ Duración aproximada: ${serv.duracion} min</p>
        `;
        grid.appendChild(card);
    });
}

function renderizarBarberosReserva() {
    const grid = document.getElementById('gridBarberosReserva');
    grid.innerHTML = '';

    barberiaActiva.barberos.forEach((barb, index) => {
        const card = document.createElement('div');
        card.className = 'barber-option-card';
        if (index === 0) {
            card.classList.add('selected');
            barberoElegido = barb;
        }

        card.onclick = () => {
            document.querySelectorAll('.barber-option-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            barberoElegido = barb;
            actualizarResumen();
        };

        card.innerHTML = `
            <h3>${barb.nombre}</h3>
            <p>${barb.especialidad}</p>
            <span class="barber-avail-tag">🕒 ${barb.turno}</span>
        `;
        grid.appendChild(card);
    });
}

function renderizarHorasDisponibles() {
    const grid = document.getElementById('gridHorasDisponibles');
    grid.innerHTML = '';

    barberiaActiva.horas.forEach(hora => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.textContent = hora;

        btn.onclick = () => {
            document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            horaElegida = hora;
            document.getElementById('horaSeleccionada').value = hora;
            actualizarResumen();
        };

        grid.appendChild(btn);
    });
}

function actualizarResumen() {
    document.getElementById('resumenServicio').textContent = servicioElegido ? servicioElegido.nombre : 'Por elegir';
    document.getElementById('resumenBarbero').textContent = barberoElegido ? barberoElegido.nombre : 'Por elegir';
    document.getElementById('resumenHora').textContent = horaElegida || 'Por elegir';
    document.getElementById('resumenPrecio').textContent = servicioElegido ? formatoCOP(servicioElegido.precio) : '$0';
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Avatar del cliente si existe sesión
    const usuarioGuardado = localStorage.getItem('usuarioBARVEX');
    if (usuarioGuardado) {
        const datos = JSON.parse(usuarioGuardado);
        if (datos.nombres && datos.apellidos) {
            const avatar = document.getElementById('avatarClienteDetalle');
            if (avatar) {
                avatar.textContent = (datos.nombres[0] + datos.apellidos[0]).toUpperCase();
            }
        }
    }

    // 2. Configurar fecha mínima desde hoy
    const inputFecha = document.getElementById('fechaCita');
    const hoy = new Date().toISOString().split('T')[0];
    if (inputFecha) {
        inputFecha.min = hoy;
        inputFecha.value = hoy;
    }

    // 3. Cargar barbería y opciones
    barberiaActiva = obtenerBarberiaDesdeURL();
    renderizarInformacionBarberia();
    renderizarServiciosReserva();
    renderizarBarberosReserva();
    renderizarHorasDisponibles();
    actualizarResumen();

    // 4. Guardar nueva cita en localStorage y redirigir a mis_citas.html
    const formAgendar = document.getElementById('formAgendarCita');
    if (formAgendar) {
        formAgendar.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!servicioElegido || !barberoElegido || !horaElegida) {
                alert('Por favor selecciona un servicio, un barbero y una hora disponible.');
                return;
            }

            const fecha = document.getElementById('fechaCita').value;
            const obs = document.getElementById('observacionCita').value.trim();

            const citasActuales = JSON.parse(localStorage.getItem('citasBARVEX') || '[]');
            const nuevaCita = {
                id: 'BVX-' + Math.floor(210 + Math.random() * 780),
                barberia: barberiaActiva.nombre,
                direccion: barberiaActiva.direccion,
                barbero: barberoElegido.nombre,
                servicio: servicioElegido.nombre,
                fecha: fecha,
                hora: horaElegida,
                precio: servicioElegido.precio,
                estado: 'confirmada',
                observacion: obs || 'Sin observaciones.'
            };

            citasActuales.unshift(nuevaCita);
            localStorage.setItem('citasBARVEX', JSON.stringify(citasActuales));

            window.location.href = 'mis_citas.html';
        });
    }
});