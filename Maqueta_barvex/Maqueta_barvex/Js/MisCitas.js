const CITAS_INICIALES = [
    {
        id: 'BVX-204',
        barberia: "The Gentleman's Cut",
        direccion: 'Av. Principal 234, Centro',
        barbero: 'Andrés Gómez',
        servicio: 'Degradado (Fade) + Barba',
        fecha: '2026-12-12',
        hora: '10:30',
        precio: 38000,
        estado: 'confirmada',
        observacion: 'Degradado medio y perfilado con navaja.'
    },
    {
        id: 'BVX-198',
        barberia: 'Black & Sharp',
        direccion: 'Calle Reforma 89, Polanco',
        barbero: 'Carlos Mendoza',
        servicio: 'Corte Clásico',
        fecha: '2026-11-28',
        hora: '15:00',
        precio: 25000,
        estado: 'completada',
        observacion: 'Sin observaciones.'
    },
    {
        id: 'BVX-181',
        barberia: 'Royal Blade Barber',
        direccion: 'Blvd. Insurgentes 512, Roma',
        barbero: 'Mateo Silva',
        servicio: 'Corte Ejecutivo + Cejas',
        fecha: '2026-11-10',
        hora: '11:00',
        precio: 32000,
        estado: 'cancelada',
        observacion: 'Cancelada por cambio de viaje.'
    }
];

let citasCliente = [];
let filtroActual = 'todas';

function formatoCOP(valor) {
    return '$' + Number(valor).toLocaleString('es-CO');
}

function cargarCitas() {
    const guardadas = localStorage.getItem('citasBARVEX');
    if (guardadas) {
        citasCliente = JSON.parse(guardadas);
    } else {
        citasCliente = [...CITAS_INICIALES];
        localStorage.setItem('citasBARVEX', JSON.stringify(citasCliente));
    }
}

function guardarCitas() {
    localStorage.setItem('citasBARVEX', JSON.stringify(citasCliente));
}

function actualizarKPIs() {
    const proximas = citasCliente.filter(c => c.estado === 'confirmada').length;
    const completadas = citasCliente.filter(c => c.estado === 'completada').length;
    const canceladas = citasCliente.filter(c => c.estado === 'cancelada').length;

    document.getElementById('kpiProximas').textContent = proximas;
    document.getElementById('kpiCompletadas').textContent = completadas;
    document.getElementById('kpiCanceladas').textContent = canceladas;
}

function filtrarCitas(estado, boton) {
    filtroActual = estado;
    document.querySelectorAll('.filter-chip').forEach(btn => btn.classList.remove('active'));
    if (boton) boton.classList.add('active');
    renderizarCitas();
}

function cancelarCitaCliente(idCita) {
    if (!confirm('¿Seguro que deseas cancelar esta cita?')) return;

    const cita = citasCliente.find(c => c.id === idCita);
    if (cita) {
        cita.estado = 'cancelada';
        guardarCitas();
        actualizarKPIs();
        renderizarCitas();
    }
}

function renderizarCitas() {
    const contenedor = document.getElementById('contenedorMisCitas');
    const estadoVacio = document.getElementById('estadoSinCitas');
    contenedor.innerHTML = '';

    const filtradas = filtroActual === 'todas'
        ? citasCliente
        : citasCliente.filter(c => c.estado === filtroActual);

    if (filtradas.length === 0) {
        estadoVacio.style.display = 'block';
        return;
    }

    estadoVacio.style.display = 'none';

    const etiquetasEstado = {
        confirmada: 'Próxima',
        completada: 'Completada',
        cancelada: 'Cancelada'
    };

    filtradas.forEach(cita => {
        const card = document.createElement('article');
        card.className = 'cita-cliente-card';

        const btnCancelar = cita.estado === 'confirmada'
            ? `<button type="button" class="btn-cancelar-cita" onclick="cancelarCitaCliente('${cita.id}')">Cancelar cita</button>`
            : '';

        card.innerHTML = `
            <div class="cita-fecha-badge">
                <span class="cita-dia">📅 ${cita.fecha}</span>
                <span class="cita-hora">🕒 ${cita.hora}</span>
            </div>

            <div class="cita-datos-principales">
                <div class="cita-encabezado">
                    <h3>${cita.barberia}</h3>
                    <span class="estado-cita ${cita.estado}">${etiquetasEstado[cita.estado] || cita.estado}</span>
                    <small class="text-muted">#${cita.id}</small>
                </div>
                <p class="cita-linea">✂️ <strong>Servicio:</strong> ${cita.servicio} &nbsp;|&nbsp; <strong>Barbero:</strong> ${cita.barbero}</p>
                <p class="cita-linea">📍 ${cita.direccion}</p>
                <p class="cita-obs"><strong>Observación:</strong> ${cita.observacion || 'Ninguna'}</p>
            </div>

            <div class="cita-lado-derecho">
                <span class="cita-precio">${formatoCOP(cita.precio)}</span>
                ${btnCancelar}
            </div>
        `;

        contenedor.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const usuarioGuardado = localStorage.getItem('usuarioBARVEX');
    if (usuarioGuardado) {
        const datos = JSON.parse(usuarioGuardado);
        if (datos.nombres && datos.apellidos) {
            const avatar = document.getElementById('avatarClienteCitas');
            if (avatar) {
                avatar.textContent = (datos.nombres[0] + datos.apellidos[0]).toUpperCase();
            }
            const titulo = document.getElementById('tituloMisCitas');
            if (titulo) {
                titulo.textContent = `Mis Citas — ${datos.nombres}`;
            }
        }
    }

    cargarCitas();
    actualizarKPIs();
    renderizarCitas();
});