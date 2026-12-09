// Estado del calendario de la sede
let fechaVistaAdmin = new Date(2026, 11, 1); // Diciembre 2026
let fechaSeleccionadaAdmin = '2026-12-08';

// Equipo de barberos de la sede
const barberosSede = [
    { doc: '1023456789', nombre: 'Andrés Gómez', especialidad: 'Degradados y Barba' },
    { doc: '1098765432', nombre: 'Carlos Mendoza', especialidad: 'Corte Clásico y Diseño' },
    { doc: '1045678901', nombre: 'Mateo Silva', especialidad: 'Fade y Perfilado' }
];

// Disponibilidad de cada barbero por fecha (conectada con citas)
const disponibilidadBarberos = {
    '2026-12-08': {
        'Andrés Gómez': { trabaja: true, inicio: '09:00', fin: '19:00', motivo: '' },
        'Carlos Mendoza': { trabaja: true, inicio: '10:00', fin: '20:00', motivo: '' },
        'Mateo Silva': { trabaja: true, inicio: '09:00', fin: '18:00', motivo: '' }
    },
    '2026-12-09': {
        'Andrés Gómez': { trabaja: true, inicio: '09:00', fin: '19:00', motivo: '' },
        'Carlos Mendoza': { trabaja: false, inicio: '', fin: '', motivo: 'Día compensatorio' },
        'Mateo Silva': { trabaja: true, inicio: '10:00', fin: '19:00', motivo: '' }
    },
    '2026-12-10': {
        'Andrés Gómez': { trabaja: false, inicio: '', fin: '', motivo: 'Cita médica personal' },
        'Carlos Mendoza': { trabaja: true, inicio: '09:00', fin: '20:00', motivo: '' },
        'Mateo Silva': { trabaja: true, inicio: '09:00', fin: '19:00', motivo: '' }
    }
};

// Citas de toda la sede agrupadas por fecha
const citasPorFechaAdmin = {
    '2026-12-08': [
        {
            id: 'C-101',
            hora: '10:00 - 10:45',
            cliente: 'Juan Pablo Ramírez',
            telefono: '312 458 9012',
            barbero: 'Andrés Gómez',
            servicio: 'Degradado (Fade) + Barba',
            precio: 38000,
            estado: 'completada',
            facturada: true
        },
        {
            id: 'C-102',
            hora: '11:30 - 12:00',
            cliente: 'Sebastián Torres',
            telefono: '301 789 3344',
            barbero: 'Andrés Gómez',
            servicio: 'Corte Clásico',
            precio: 25000,
            estado: 'completada',
            facturada: false
        },
        {
            id: 'C-103',
            hora: '14:00 - 14:40',
            cliente: 'Andrés Felipe Castro',
            telefono: '315 602 1198',
            barbero: 'Mateo Silva',
            servicio: 'Corte Ejecutivo + Cejas',
            precio: 32000,
            estado: 'pendiente',
            facturada: false
        },
        {
            id: 'C-104',
            hora: '16:00 - 16:30',
            cliente: 'Mateo Valencia',
            telefono: '320 991 4455',
            barbero: 'Carlos Mendoza',
            servicio: 'Ritual de Barba Premium',
            precio: 22000,
            estado: 'pendiente',
            facturada: false
        }
    ],
    '2026-12-09': [
        {
            id: 'C-105',
            hora: '11:00 - 11:30',
            cliente: 'Daniel Morales',
            telefono: '318 223 6789',
            barbero: 'Andrés Gómez',
            servicio: 'Corte Clásico',
            precio: 25000,
            estado: 'pendiente',
            facturada: false
        },
        {
            id: 'C-106',
            hora: '15:00 - 15:45',
            cliente: 'Julián Gómez',
            telefono: '300 441 2233',
            barbero: 'Mateo Silva',
            servicio: 'Degradado (Fade) + Barba',
            precio: 38000,
            estado: 'pendiente',
            facturada: false
        }
    ],
    '2026-12-10': [
        {
            id: 'C-107',
            hora: '10:30 - 11:15',
            cliente: 'Ricardo Peña',
            telefono: '311 555 8899',
            barbero: 'Andrés Gómez',
            servicio: 'Degradado (Fade) + Barba',
            precio: 38000,
            estado: 'pendiente',
            facturada: false
        }
    ]
};

// Catálogo de servicios
let serviciosSede = [
    { id: 1, nombre: 'Corte Clásico', descripcion: 'Corte tradicional a tijera y máquina con lavado y peinado profesional.', precio: 25000, duracion: 30 },
    { id: 2, nombre: 'Degradado (Fade) + Barba', descripcion: 'Desvanecido de precisión con navaja, perfilado de barba y toalla caliente.', precio: 38000, duracion: 45 },
    { id: 3, nombre: 'Ritual de Barba Premium', descripcion: 'Afeitado clásico con vaporizador, aceites esenciales e hidratación facial.', precio: 22000, duracion: 30 },
    { id: 4, nombre: 'Corte Ejecutivo + Cejas', descripcion: 'Estilismo completo, perfilado de cejas con navaja y mascarilla negra.', precio: 32000, duracion: 40 }
];

// Facturas emitidas
let facturasSede = [
    { numero: 'FAC-2026-001', fecha: '2026-12-08 10:48', detalle: 'Juan Pablo Ramírez — Degradado + Barba', metodo: 'Nequi / Daviplata', total: 38000, estado: 'pagada' },
    { numero: 'FAC-2026-002', fecha: '2026-12-07 18:15', detalle: 'Camilo Herrera — Corte Clásico', metodo: 'Efectivo', total: 25000, estado: 'pagada' }
];

const mesesNombres = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const diasSemanaNombres = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

function formatoCOP(valor) {
    return '$' + Number(valor).toLocaleString('es-CO');
}

function obtenerTurnoBarbero(fechaISO, nombreBarbero) {
    if (disponibilidadBarberos[fechaISO] && disponibilidadBarberos[fechaISO][nombreBarbero]) {
        return disponibilidadBarberos[fechaISO][nombreBarbero];
    }
    return { trabaja: true, inicio: '09:00', fin: '19:00', motivo: '' };
}

function formatearFechaBonita(fechaISO) {
    const [anio, mes, dia] = fechaISO.split('-').map(Number);
    const fecha = new Date(anio, mes - 1, dia);
    return `${diasSemanaNombres[fecha.getDay()]}, ${dia} de ${mesesNombres[mes - 1]}`;
}

// 1. RENDERIZAR CALENDARIO MENSUAL DE LA SEDE
function renderizarCalendarioAdmin() {
    const anio = fechaVistaAdmin.getFullYear();
    const mes = fechaVistaAdmin.getMonth();

    document.getElementById('tituloMesAdmin').textContent = `${mesesNombres[mes]} ${anio}`;
    const grid = document.getElementById('gridDiasAdmin');
    grid.innerHTML = '';

    const primerDia = new Date(anio, mes, 1).getDay();
    const offset = primerDia === 0 ? 6 : primerDia - 1;
    const totalDias = new Date(anio, mes + 1, 0).getDate();

    for (let i = 0; i < offset; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-day-empty';
        grid.appendChild(empty);
    }

    for (let dia = 1; dia <= totalDias; dia++) {
        const fechaISO = `${anio}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        const citas = citasPorFechaAdmin[fechaISO] || [];

        // Contar cuántos barberos están ausentes ese día
        let ausentes = 0;
        barberosSede.forEach(b => {
            if (!obtenerTurnoBarbero(fechaISO, b.nombre).trabaja) ausentes++;
        });

        const cell = document.createElement('div');
        cell.className = 'cal-day-cell';
        if (fechaISO === '2026-12-08') cell.classList.add('today');
        if (fechaISO === fechaSeleccionadaAdmin) cell.classList.add('selected');

        cell.onclick = () => seleccionarDiaAdmin(fechaISO);

        const pillCitas = citas.length > 0
            ? `<span class="cal-cita-pill">${citas.length} ${citas.length === 1 ? 'cita' : 'citas'}</span>`
            : '';

        const tagEstadoBarberos = ausentes > 0
            ? `<span class="cal-ausencia-tag">⚠️ ${ausentes} ausente</span>`
            : `<span class="cal-ok-tag">Equipo completo</span>`;

        cell.innerHTML = `
            <div class="cal-day-top">
                <span class="cal-day-num">${dia}</span>
                ${pillCitas}
            </div>
            ${tagEstadoBarberos}
        `;
        grid.appendChild(cell);
    }
}

// 2. SELECCIONAR DÍA Y SINCRONIZAR CITAS + DISPONIBILIDAD DE BARBEROS
function seleccionarDiaAdmin(fechaISO) {
    fechaSeleccionadaAdmin = fechaISO;
    const textoFecha = formatearFechaBonita(fechaISO);

    document.getElementById('tituloFechaAdmin').textContent = textoFecha;
    document.getElementById('tituloFechaDisponibilidad').textContent = textoFecha;
    document.getElementById('kpiSubFechaAdmin').textContent = textoFecha;
    document.getElementById('inputFechaDisponibilidad').value = fechaISO;

    renderizarCalendarioAdmin();
    renderizarDetalleDiaAdmin();
    renderizarModuloDisponibilidad();
}

function cambiarFechaDesdeInput(nuevaFecha) {
    if (!nuevaFecha) return;
    const [anio, mes] = nuevaFecha.split('-').map(Number);
    fechaVistaAdmin = new Date(anio, mes - 1, 1);
    seleccionarDiaAdmin(nuevaFecha);
}

// 3. RENDERIZAR PANEL DERECHO DE CITAS DEL DÍA (CON CLIENTE Y BARBERO)
function renderizarDetalleDiaAdmin() {
    const filtroBarbero = document.getElementById('filtroBarberoCitas').value;
    const citasDia = citasPorFechaAdmin[fechaSeleccionadaAdmin] || [];

    // Actualizar resumen de disponibilidad de barberos arriba de las citas
    const strip = document.getElementById('resumenBarberosDia');
    strip.innerHTML = '';
    let activosCount = 0;

    barberosSede.forEach(b => {
        const turno = obtenerTurnoBarbero(fechaSeleccionadaAdmin, b.nombre);
        if (turno.trabaja) activosCount++;

        const span = document.createElement('span');
        span.className = `strip-pill ${turno.trabaja ? 'on' : 'off'}`;
        span.textContent = turno.trabaja
            ? `✂️ ${b.nombre.split(' ')[0]}: ${turno.inicio}-${turno.fin}`
            : `✕ ${b.nombre.split(' ')[0]}: No labora`;
        strip.appendChild(span);
    });

    document.getElementById('kpiBarberosActivos').textContent = `${activosCount} / ${barberosSede.length}`;
    document.getElementById('kpiCitasDiaAdmin').textContent = citasDia.length;

    // Filtrar y dibujar tarjetas de citas
    const lista = document.getElementById('listaCitasAdminDia');
    lista.innerHTML = '';

    const citasFiltradas = filtroBarbero === 'todos'
        ? citasDia
        : citasDia.filter(c => c.barbero === filtroBarbero);

    if (citasFiltradas.length === 0) {
        lista.innerHTML = `<div class="empty-day-box">No hay citas registradas para esta selección.</div>`;
        return;
    }

    citasFiltradas.forEach(cita => {
        const turnoBarbero = obtenerTurnoBarbero(fechaSeleccionadaAdmin, cita.barbero);
        const hayConflicto = !turnoBarbero.trabaja && cita.estado !== 'completada';

        const card = document.createElement('article');
        card.className = `admin-cita-card ${hayConflicto ? 'conflict' : ''}`;

        const alertaConflicto = hayConflicto
            ? `<div class="conflict-alert-msg">⚠️ <strong>Alerta:</strong> ${cita.barbero} está marcado como <em>No labora</em> este día (${turnoBarbero.motivo}).</div>`
            : '';

        const accionFactura = cita.facturada
            ? `<span class="badge-estado pagada">✓ Facturada</span>`
            : `<button type="button" class="btn-invoice" onclick="abrirModalFacturar('${cita.id}')">Emitir Factura</button>`;

        card.innerHTML = `
            <div class="cita-row-top">
                <span class="cita-time-gold">🕒 ${cita.hora} (${cita.id})</span>
                <span class="badge-estado ${cita.estado}">${cita.estado === 'completada' ? 'Completada' : 'Pendiente'}</span>
            </div>
            <h4 class="cita-client-title">👤 Cliente: ${cita.cliente}</h4>
            <p class="cita-meta-line">✂️ <strong>Barbero asignado:</strong> ${cita.barbero}</p>
            <p class="cita-meta-line">💈 <strong>Servicio:</strong> ${cita.servicio} — <strong class="gold-text">${formatoCOP(cita.precio)}</strong></p>
            ${alertaConflicto}
            <div class="cita-footer-actions">
                <small class="text-muted">📞 ${cita.telefono}</small>
                ${accionFactura}
            </div>
        `;
        lista.appendChild(card);
    });
}

// 4. RENDERIZAR PESTAÑA DE DISPONIBILIDAD DE BARBEROS
function renderizarModuloDisponibilidad() {
    const grid = document.getElementById('gridDisponibilidadBarberos');
    grid.innerHTML = '';

    const citasDia = citasPorFechaAdmin[fechaSeleccionadaAdmin] || [];

    barberosSede.forEach(barbero => {
        const turno = obtenerTurnoBarbero(fechaSeleccionadaAdmin, barbero.nombre);
        const citasAsignadas = citasDia.filter(c => c.barbero === barbero.nombre).length;

        const card = document.createElement('article');
        card.className = 'barber-avail-card';

        const estadoBadge = turno.trabaja
            ? `<span class="badge-estado disponible">Disponible</span>`
            : `<span class="badge-estado ausente">No labora</span>`;

        const detalleHorario = turno.trabaja
            ? `<strong>🕒 Turno: ${turno.inicio} - ${turno.fin}</strong>`
            : `<strong style="color:#F87171;">✕ Ausente (${turno.motivo || 'Sin motivo'})</strong>`;

        card.innerHTML = `
            <div class="barber-avail-top">
                <div>
                    <h4>${barbero.nombre}</h4>
                    <span class="barber-spec">${barbero.especialidad}</span>
                </div>
                ${estadoBadge}
            </div>

            <div class="avail-shift-box">
                <span>HORARIO DEL DÍA</span>
                ${detalleHorario}
            </div>

            <div class="d-flex justify-content-between align-items-center">
                <span class="avail-citas-count">📅 ${citasAsignadas} ${citasAsignadas === 1 ? 'cita agendada' : 'citas agendadas'}</span>
                <button type="button" class="btn-sm-edit" onclick="abrirModalDispBarbero('${barbero.nombre}')">
                    Editar Turno
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function abrirModalDispBarbero(nombreBarbero) {
    const turno = obtenerTurnoBarbero(fechaSeleccionadaAdmin, nombreBarbero);

    document.getElementById('dispNombreBarbero').value = nombreBarbero;
    document.getElementById('modalLabelBarbero').textContent = nombreBarbero;
    document.getElementById('modalLabelFecha').textContent = formatearFechaBonita(fechaSeleccionadaAdmin);

    const select = document.getElementById('dispEstadoSelect');
    select.value = turno.trabaja ? 'trabaja' : 'no_trabaja';
    document.getElementById('dispHoraInicio').value = turno.inicio || '09:00';
    document.getElementById('dispHoraFin').value = turno.fin || '19:00';
    document.getElementById('dispMotivoInput').value = turno.motivo || '';

    toggleCamposModalDisp();
    new bootstrap.Modal(document.getElementById('modalEditarDisponibilidadBarbero')).show();
}

function toggleCamposModalDisp() {
    const estado = document.getElementById('dispEstadoSelect').value;
    document.getElementById('modalBloqueHoras').style.display = estado === 'trabaja' ? 'flex' : 'none';
    document.getElementById('modalBloqueMotivo').style.display = estado === 'no_trabaja' ? 'block' : 'none';
}

function cambiarMesAdmin(delta) {
    fechaVistaAdmin.setMonth(fechaVistaAdmin.getMonth() + delta);
    renderizarCalendarioAdmin();
}

function irAHoyAdmin() {
    fechaVistaAdmin = new Date(2026, 11, 1);
    seleccionarDiaAdmin('2026-12-08');
}

// 5. CATÁLOGO DE SERVICIOS Y FACTURACIÓN
function renderizarServicios() {
    const grid = document.getElementById('gridServiciosSede');
    grid.innerHTML = '';

    serviciosSede.forEach(serv => {
        const card = document.createElement('article');
        card.className = 'service-item-card';
        card.innerHTML = `
            <div>
                <div class="service-card-top">
                    <h3>${serv.nombre}</h3>
                    <span class="service-price-tag">${formatoCOP(serv.precio)}</span>
                </div>
                <p class="service-desc">${serv.descripcion}</p>
            </div>
            <div class="service-card-bottom">
                <span class="service-duration">⏱️ Duración: <strong>${serv.duracion} min</strong></span>
                <div class="service-btns">
                    <button type="button" class="btn-sm-edit" onclick="editarServicio(${serv.id})">Editar</button>
                    <button type="button" class="btn-sm-delete" onclick="eliminarServicio(${serv.id})">Eliminar</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    document.getElementById('kpiTotalServicios').textContent = serviciosSede.length;
}

function renderizarFacturas() {
    const tbody = document.getElementById('tablaFacturasSede');
    tbody.innerHTML = '';

    let totalGanancias = 2577000;
    facturasSede.forEach((fac, index) => {
        if (fac.estado === 'pagada') totalGanancias += fac.total;

        const tr = document.createElement('tr');
        const btnAnular = fac.estado === 'pagada'
            ? `<button type="button" class="btn-sm-delete" onclick="anularFactura(${index})">Anular</button>`
            : `<span class="text-muted">Anulada</span>`;

        tr.innerHTML = `
            <td><strong>${fac.numero}</strong></td>
            <td>${fac.fecha}</td>
            <td>${fac.detalle}</td>
            <td>${fac.metodo}</td>
            <td><strong class="gold-text">${formatoCOP(fac.total)}</strong></td>
            <td><span class="badge-estado ${fac.estado}">${fac.estado === 'pagada' ? 'Pagada' : 'Anulada'}</span></td>
            <td class="text-end">${btnAnular}</td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('kpiGananciasSede').textContent = formatoCOP(totalGanancias);
}

function editarServicio(id) {
    const serv = serviciosSede.find(s => s.id === id);
    if (!serv) return;

    document.getElementById('tituloModalServicio').textContent = 'Editar Servicio';
    document.getElementById('servicioIdEdit').value = serv.id;
    document.getElementById('nombreServicio').value = serv.nombre;
    document.getElementById('descripcionServicio').value = serv.descripcion;
    document.getElementById('precioServicio').value = serv.precio;
    document.getElementById('duracionServicio').value = serv.duracion;

    new bootstrap.Modal(document.getElementById('modalNuevoServicio')).show();
}

function eliminarServicio(id) {
    if (!confirm('¿Eliminar este servicio del catálogo?')) return;
    serviciosSede = serviciosSede.filter(s => s.id !== id);
    renderizarServicios();
}

function abrirModalFacturar(idCita) {
    const citas = citasPorFechaAdmin[fechaSeleccionadaAdmin] || [];
    const cita = citas.find(c => c.id === idCita);
    if (!cita) return;

    document.getElementById('facturaIdCita').value = cita.id;
    document.getElementById('facturaClienteNombre').textContent = cita.cliente;
    document.getElementById('facturaBarberoNombre').textContent = cita.barbero;
    document.getElementById('facturaServicioNombre').textContent = cita.servicio;
    document.getElementById('facturaTotalValor').textContent = formatoCOP(cita.precio);

    new bootstrap.Modal(document.getElementById('modalFacturarCita')).show();
}

function anularFactura(index) {
    if (!confirm('¿Anular esta factura?')) return;
    facturasSede[index].estado = 'anulada';
    renderizarFacturas();
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Adaptar botón de volver según rol en localStorage
    const usuarioGuardado = localStorage.getItem('usuarioBARVEX');
    if (usuarioGuardado) {
        const datos = JSON.parse(usuarioGuardado);
        const btnVolver = document.getElementById('btnVolverRol');
        const badgeRol = document.getElementById('badgeRolAdminSede');
        const avatar = document.getElementById('avatarAdminSede');

        if (datos.nombres && datos.apellidos && avatar) {
            avatar.textContent = (datos.nombres[0] + datos.apellidos[0]).toUpperCase();
        }
        if (datos.rol === 'barbero') {
            if (btnVolver) btnVolver.href = 'Babero.html';
            if (badgeRol) badgeRol.textContent = 'Barbero (Admin Sede)';
        } else {
            if (btnVolver) btnVolver.href = 'Propietario.html';
            if (badgeRol) badgeRol.textContent = 'Propietario (Admin Sede)';
        }
    }

    // 2. Guardar cambios de disponibilidad de barbero
    const formDisp = document.getElementById('formDisponibilidadBarbero');
    if (formDisp) {
        formDisp.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombreBarbero = document.getElementById('dispNombreBarbero').value;
            const estado = document.getElementById('dispEstadoSelect').value;

            if (!disponibilidadBarberos[fechaSeleccionadaAdmin]) {
                disponibilidadBarberos[fechaSeleccionadaAdmin] = {};
            }

            if (estado === 'trabaja') {
                disponibilidadBarberos[fechaSeleccionadaAdmin][nombreBarbero] = {
                    trabaja: true,
                    inicio: document.getElementById('dispHoraInicio').value,
                    fin: document.getElementById('dispHoraFin').value,
                    motivo: ''
                };
            } else {
                disponibilidadBarberos[fechaSeleccionadaAdmin][nombreBarbero] = {
                    trabaja: false,
                    inicio: '',
                    fin: '',
                    motivo: document.getElementById('dispMotivoInput').value.trim() || 'Ausencia reportada'
                };
            }

            bootstrap.Modal.getInstance(document.getElementById('modalEditarDisponibilidadBarbero')).hide();
            seleccionarDiaAdmin(fechaSeleccionadaAdmin);
        });
    }

    // 3. Guardar servicio nuevo o editado
    const formServicio = document.getElementById('formServicioSede');
    if (formServicio) {
        formServicio.addEventListener('submit', function (e) {
            e.preventDefault();
            const idEdit = document.getElementById('servicioIdEdit').value;
            const nombre = document.getElementById('nombreServicio').value.trim();
            const descripcion = document.getElementById('descripcionServicio').value.trim();
            const precio = parseInt(document.getElementById('precioServicio').value, 10);
            const duracion = parseInt(document.getElementById('duracionServicio').value, 10);

            if (idEdit) {
                const index = serviciosSede.findIndex(s => s.id === parseInt(idEdit, 10));
                if (index !== -1) serviciosSede[index] = { id: parseInt(idEdit, 10), nombre, descripcion, precio, duracion };
            } else {
                const nuevoId = serviciosSede.length > 0 ? Math.max(...serviciosSede.map(s => s.id)) + 1 : 1;
                serviciosSede.push({ id: nuevoId, nombre, descripcion, precio, duracion });
            }

            renderizarServicios();
            bootstrap.Modal.getInstance(document.getElementById('modalNuevoServicio')).hide();
            formServicio.reset();
            document.getElementById('servicioIdEdit').value = '';
        });
    }

    // 4. Facturar cita
    const formFactura = document.getElementById('formGenerarFactura');
    if (formFactura) {
        formFactura.addEventListener('submit', function (e) {
            e.preventDefault();
            const idCita = document.getElementById('facturaIdCita').value;
            const metodo = document.getElementById('metodoPagoFactura').value;
            const citas = citasPorFechaAdmin[fechaSeleccionadaAdmin] || [];
            const cita = citas.find(c => c.id === idCita);

            if (cita) {
                cita.estado = 'completada';
                cita.facturada = true;

                const consecutivo = String(facturasSede.length + 1).padStart(3, '0');
                facturasSede.unshift({
                    numero: `FAC-2026-${consecutivo}`,
                    fecha: `${fechaSeleccionadaAdmin} Hoy`,
                    detalle: `${cita.cliente} (${cita.barbero}) — ${cita.servicio}`,
                    metodo: metodo,
                    total: cita.precio,
                    estado: 'pagada'
                });
            }

            renderizarDetalleDiaAdmin();
            renderizarFacturas();
            bootstrap.Modal.getInstance(document.getElementById('modalFacturarCita')).hide();
        });
    }

    // 5. Configurar sede
    const formConfig = document.getElementById('formConfigSede');
    if (formConfig) {
        formConfig.addEventListener('submit', function (e) {
            e.preventDefault();
            const checkboxes = document.querySelectorAll('#configDiasSemana input[type="checkbox"]:checked');
            if (checkboxes.length === 0) {
                alert('Selecciona al menos un día de atención.');
                return;
            }

            const dias = Array.from(checkboxes).map(cb => ({
                nombre: cb.value,
                orden: parseInt(cb.getAttribute('data-orden'), 10)
            }));

            let consecutivos = dias.length > 1;
            for (let i = 1; i < dias.length; i++) {
                if (dias[i].orden !== dias[i - 1].orden + 1) {
                    consecutivos = false;
                    break;
                }
            }

            const textoDias = consecutivos
                ? `${dias[0].nombre}-${dias[dias.length - 1].nombre}`
                : dias.map(d => d.nombre).join(', ');

            document.getElementById('tituloSedeAdmin').textContent = document.getElementById('configNombreSede').value.trim();
            document.getElementById('infoMetaSede').innerHTML = `📍 ${document.getElementById('configDireccionSede').value.trim()} &nbsp;|&nbsp; 📞 ${document.getElementById('configTelefonoSede').value.trim()} &nbsp;|&nbsp; 🕒 ${textoDias} ${document.getElementById('configApertura').value} - ${document.getElementById('configCierre').value}`;

            bootstrap.Modal.getInstance(document.getElementById('modalConfigSede')).hide();
        });
    }

    // Inicializar
    seleccionarDiaAdmin(fechaSeleccionadaAdmin);
    renderizarServicios();
    renderizarFacturas();
});