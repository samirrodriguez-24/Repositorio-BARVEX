// Fecha actual de referencia (Diciembre 2026)
let fechaActualVista = new Date(2026, 11, 1); // Mes 11 = Diciembre
let fechaSeleccionadaStr = '2026-12-08';

// Horarios personalizados por fecha (YYYY-MM-DD)
const horariosPorDia = {
    '2026-12-08': { trabaja: true, inicio: '09:00', fin: '19:00', motivo: '' },
    '2026-12-09': { trabaja: true, inicio: '10:00', fin: '20:00', motivo: '' },
    '2026-12-10': { trabaja: false, inicio: '', fin: '', motivo: 'Día libre compensatorio' },
    '2026-12-12': { trabaja: true, inicio: '08:30', fin: '18:00', motivo: '' }
};

// Citas con detalles completos del cliente por fecha
const citasPorDia = {
    '2026-12-08': [
        {
            id: 101,
            hora: '10:00 - 10:45',
            cliente: 'Juan Pablo Ramírez',
            telefono: '312 458 9012',
            correo: 'jp.ramirez@email.com',
            servicio: 'Corte clásico + Perfilado de barba',
            precio: '$38.000',
            observacion: 'Degradado medio con navaja y toalla caliente.',
            estado: 'completada'
        },
        {
            id: 102,
            hora: '11:30 - 12:00',
            cliente: 'Sebastián Torres',
            telefono: '301 789 3344',
            correo: 'sebas.torres@email.com',
            servicio: 'Degradado (Mid Fade)',
            precio: '$25.000',
            observacion: 'Sin observaciones adicionales.',
            estado: 'pendiente'
        },
        {
            id: 103,
            hora: '15:00 - 15:40',
            cliente: 'Andrés Felipe Castro',
            telefono: '315 602 1198',
            correo: 'af.castro@email.com',
            servicio: 'Corte + Diseño de líneas',
            precio: '$32.000',
            observacion: 'Llega 5 minutos antes.',
            estado: 'pendiente'
        }
    ],
    '2026-12-09': [
        {
            id: 104,
            hora: '14:00 - 14:45',
            cliente: 'Mateo Valencia',
            telefono: '320 991 4455',
            correo: 'mvalencia@email.com',
            servicio: 'Ritual de Barba Premium',
            precio: '$22.000',
            observacion: 'Piel sensible, usar bálsamo hidratante.',
            estado: 'pendiente'
        }
    ],
    '2026-12-12': [
        {
            id: 105,
            hora: '09:30 - 10:15',
            cliente: 'Daniel Morales',
            telefono: '318 223 6789',
            correo: 'dmorales@email.com',
            servicio: 'Corte Ejecutivo + Cejas',
            precio: '$30.000',
            observacion: 'Corte con tijera arriba.',
            estado: 'pendiente'
        }
    ]
};

const nombresMeses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const nombresDiasSemana = [
    'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
];

function formatearFechaISO(anio, mes, dia) {
    const m = String(mes + 1).padStart(2, '0');
    const d = String(dia).padStart(2, '0');
    return `${anio}-${m}-${d}`;
}

function formatearFechaLegible(fechaISO) {
    const [anio, mes, dia] = fechaISO.split('-').map(Number);
    const fechaObj = new Date(anio, mes - 1, dia);
    const diaSemana = nombresDiasSemana[fechaObj.getDay()];
    return `${diaSemana}, ${dia} de ${nombresMeses[mes - 1]}`;
}

// Renderizar calendario mensual
function renderizarCalendario() {
    const anio = fechaActualVista.getFullYear();
    const mes = fechaActualVista.getMonth();

    document.getElementById('tituloMesCalendario').textContent = `${nombresMeses[mes]} ${anio}`;

    const grid = document.getElementById('gridDiasCalendario');
    grid.innerHTML = '';

    // Primer día del mes (ajustado para que Lunes = 0 ... Domingo = 6)
    const primerDiaSemana = new Date(anio, mes, 1).getDay();
    const offsetLunes = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;
    const totalDiasMes = new Date(anio, mes + 1, 0).getDate();

    // Celdas vacías iniciales
    for (let i = 0; i < offsetLunes; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-day-empty';
        grid.appendChild(empty);
    }

    // Días del mes
    for (let dia = 1; dia <= totalDiasMes; dia++) {
        const fechaISO = formatearFechaISO(anio, mes, dia);
        const citasDia = citasPorDia[fechaISO] || [];
        const horarioDia = horariosPorDia[fechaISO] || { trabaja: true, inicio: '09:00', fin: '19:00' };

        const cell = document.createElement('div');
        cell.className = 'cal-day-cell';
        if (fechaISO === '2026-12-08') cell.classList.add('today');
        if (fechaISO === fechaSeleccionadaStr) cell.classList.add('selected');
        if (!horarioDia.trabaja) cell.classList.add('no-work');

        cell.onclick = () => seleccionarDiaCalendario(fechaISO);

        const badgeCitas = citasDia.length > 0
            ? `<span class="cal-cita-pill">${citasDia.length} ${citasDia.length === 1 ? 'cita' : 'citas'}</span>`
            : '';

        const etiquetaTurno = horarioDia.trabaja
            ? `<span class="cal-shift-tag">${horarioDia.inicio}-${horarioDia.fin}</span>`
            : `<span class="cal-shift-tag off">No labora</span>`;

        cell.innerHTML = `
            <div class="cal-day-top">
                <span class="cal-day-num">${dia}</span>
                ${badgeCitas}
            </div>
            ${etiquetaTurno}
        `;

        grid.appendChild(cell);
    }

    actualizarKPIsGlobales();
}

// Seleccionar un día y cargar su configuración y citas con detalles del cliente
function seleccionarDiaCalendario(fechaISO) {
    fechaSeleccionadaStr = fechaISO;
    renderizarCalendario();

    const tituloFecha = formatearFechaLegible(fechaISO);
    document.getElementById('tituloFechaSeleccionada').textContent = tituloFecha;
    document.getElementById('kpiFechaSeleccionadaLabel').textContent = tituloFecha;

    // 1. Cargar horario de ese día en el formulario derecho
    const config = horariosPorDia[fechaISO] || { trabaja: true, inicio: '09:00', fin: '19:00', motivo: '' };
    const pillEstado = document.getElementById('pillEstadoDia');

    const radioTrabaja = document.querySelector('input[name="estadoLaboralDia"][value="trabaja"]');
    const radioNoTrabaja = document.querySelector('input[name="estadoLaboralDia"][value="no_trabaja"]');

    if (config.trabaja) {
        radioTrabaja.checked = true;
        pillEstado.className = 'day-status-pill laboral';
        pillEstado.textContent = `${config.inicio} - ${config.fin}`;
        document.getElementById('horaEntradaDia').value = config.inicio || '09:00';
        document.getElementById('horaSalidaDia').value = config.fin || '19:00';
    } else {
        radioNoTrabaja.checked = true;
        pillEstado.className = 'day-status-pill libre';
        pillEstado.textContent = 'No labora';
        document.getElementById('motivoNoTrabaja').value = config.motivo || '';
    }
    toggleCamposHorarioDia();

    // 2. Cargar citas del día con los datos completos del cliente
    const citas = citasPorDia[fechaISO] || [];
    document.getElementById('kpiCitasDia').textContent = citas.length;

    const contenedorCitas = document.getElementById('listaCitasDiaSeleccionado');
    contenedorCitas.innerHTML = '';

    if (citas.length === 0) {
        contenedorCitas.innerHTML = `
            <div class="empty-day-box">
                No tienes citas agendadas para este día.
            </div>
        `;
        return;
    }

    citas.forEach(cita => {
        const card = document.createElement('article');
        card.className = 'client-cita-card';

        let textoEstado = 'Confirmada';
        if (cita.estado === 'completada') textoEstado = 'Completada';
        if (cita.estado === 'cancelada') textoEstado = 'Cancelada';

        const botonesAccion = cita.estado === 'pendiente'
            ? `
                <div class="cita-card-btns">
                    <button type="button" class="btn-gold-sm" onclick="cambiarEstadoCita(${cita.id}, 'completada')">✓ Completar cita</button>
                    <button type="button" class="btn-cancel-sm" onclick="cambiarEstadoCita(${cita.id}, 'cancelada')">Cancelar</button>
                </div>
              `
            : '';

        card.innerHTML = `
            <div class="cita-top-line">
                <span class="cita-hour-tag">🕒 ${cita.hora}</span>
                <span class="app-badge ${cita.estado}">${textoEstado}</span>
            </div>
            <h4 class="client-name-title">👤 ${cita.cliente}</h4>
            <p class="client-detail-row">📞 <strong>Tel:</strong> ${cita.telefono} &nbsp;|&nbsp; ✉️ ${cita.correo}</p>
            <p class="client-detail-row">✂️ <strong>Servicio:</strong> ${cita.servicio} (${cita.precio})</p>
            <div class="client-obs-box">
                <strong>Nota del cliente:</strong> ${cita.observacion}
            </div>
            ${botonesAccion}
        `;

        contenedorCitas.appendChild(card);
    });
}

function toggleCamposHorarioDia() {
    const estado = document.querySelector('input[name="estadoLaboralDia"]:checked').value;
    const bloqueHoras = document.getElementById('bloqueHorasTrabajo');
    const bloqueMotivo = document.getElementById('bloqueMotivoAusencia');

    if (estado === 'trabaja') {
        bloqueHoras.style.display = 'flex';
        bloqueMotivo.style.display = 'none';
    } else {
        bloqueHoras.style.display = 'none';
        bloqueMotivo.style.display = 'block';
    }
}

function cambiarEstadoCita(idCita, nuevoEstado) {
    if (nuevoEstado === 'cancelada' && !confirm('¿Seguro que deseas cancelar esta cita?')) return;

    const citas = citasPorDia[fechaSeleccionadaStr] || [];
    const cita = citas.find(c => c.id === idCita);
    if (cita) {
        cita.estado = nuevoEstado;
        seleccionarDiaCalendario(fechaSeleccionadaStr);
    }
}

function cambiarMes(delta) {
    fechaActualVista.setMonth(fechaActualVista.getMonth() + delta);
    renderizarCalendario();
}

function irAHoy() {
    fechaActualVista = new Date(2026, 11, 1);
    seleccionarDiaCalendario('2026-12-08');
}

function actualizarKPIsGlobales() {
    let totalCitas = 0;
    Object.values(citasPorDia).forEach(lista => totalCitas += lista.length);
    document.getElementById('kpiTotalMes').textContent = totalCitas;

    let diasNoLaborales = 0;
    Object.values(horariosPorDia).forEach(h => {
        if (!h.trabaja) diasNoLaborales++;
    });
    document.getElementById('kpiDiasLibres').textContent = diasNoLaborales;
}

function cambiarEstadoAgenda() {
    const select = document.getElementById('selectEstadoAgenda');
    const texto = document.getElementById('textoEstadoAgenda');
    const valor = select.value;

    texto.className = 'status-text';

    if (valor === 'disponible') {
        texto.classList.add('disponible');
        texto.textContent = '🟢 Disponible para reservas';
    } else if (valor === 'ocupado') {
        texto.classList.add('ocupado');
        texto.textContent = '🟡 Agenda Ocupada (Pausa temporal)';
    } else {
        texto.classList.add('ausente');
        texto.textContent = '🔴 No laboro hoy (Agenda cerrada)';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar datos del barbero desde localStorage si existen
    const usuarioGuardado = localStorage.getItem('usuarioBARVEX');
    if (usuarioGuardado) {
        const datos = JSON.parse(usuarioGuardado);
        if (datos.nombres && datos.apellidos) {
            const iniciales = (datos.nombres[0] + datos.apellidos[0]).toUpperCase();
            const avatar = document.getElementById('avatarBarbero');
            if (avatar) avatar.textContent = iniciales;

            const saludo = document.getElementById('saludoBarbero');
            if (saludo) saludo.textContent = `Calendario de ${datos.nombres}`;
        }

        if (datos.especialidad) {
            const esp = document.getElementById('especialidadBarbero');
            if (esp) esp.textContent = `Especialidad: ${datos.especialidad}`;
        }

        if (datos.nombre_barberia) {
            const sedeTag = document.getElementById('sedeAsignadaTag');
            if (sedeTag) sedeTag.textContent = `SEDE: ${datos.nombre_barberia.toUpperCase()}`;
        }

        if (datos.esAdminSede) {
            const btnAdmin = document.getElementById('btnAccesoAdmin');
            const badgeRol = document.getElementById('badgeRolBarbero');
            if (btnAdmin) btnAdmin.style.display = 'inline-block';
            if (badgeRol) badgeRol.textContent = 'Barbero + Admin';
        }
    }

    // 2. Guardar configuración de jornada del día seleccionado
    const formJornada = document.getElementById('formJornadaDia');
    if (formJornada) {
        formJornada.addEventListener('submit', function (e) {
            e.preventDefault();
            const estado = document.querySelector('input[name="estadoLaboralDia"]:checked').value;

            if (estado === 'trabaja') {
                const inicio = document.getElementById('horaEntradaDia').value;
                const fin = document.getElementById('horaSalidaDia').value;

                if (!inicio || !fin || inicio >= fin) {
                    alert('La hora de salida debe ser mayor que la hora de inicio.');
                    return;
                }

                horariosPorDia[fechaSeleccionadaStr] = {
                    trabaja: true,
                    inicio: inicio,
                    fin: fin,
                    motivo: ''
                };
            } else {
                const motivo = document.getElementById('motivoNoTrabaja').value.trim();
                horariosPorDia[fechaSeleccionadaStr] = {
                    trabaja: false,
                    inicio: '',
                    fin: '',
                    motivo: motivo || 'No labora'
                };
            }

            seleccionarDiaCalendario(fechaSeleccionadaStr);
        });
    }

    // 3. Inicializar calendario en el día actual de referencia
    seleccionarDiaCalendario(fechaSeleccionadaStr);
});