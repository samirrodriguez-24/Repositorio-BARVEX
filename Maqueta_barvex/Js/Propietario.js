let contadorSedes = 2;

// Abrir modal para asignar administrador a una sede específica
function abrirModalAdmin(idSede, nombreSede) {
    document.getElementById('sedeIdSeleccionada').value = idSede;
    document.getElementById('nombreSedeModal').textContent = nombreSede;

    const modal = new bootstrap.Modal(document.getElementById('modalAsignarAdmin'));
    modal.show();
}

// Abrir modal para editar el horario de atención de una sede
function abrirModalHorario(idSede, nombreSede) {
    document.getElementById('sedeIdHorario').value = idSede;
    document.getElementById('nombreSedeHorario').textContent = nombreSede;

    const modal = new bootstrap.Modal(document.getElementById('modalEditarHorario'));
    modal.show();
}

// Alternar rol de Administrador directamente desde la tabla de trabajadores
function alternarRolAdmin(idTrabajador, nombreTrabajador, idSede) {
    const badgeRol = document.getElementById(`rol-trab-${idTrabajador}`);
    const etiquetaAdminSede = document.getElementById(`admin-sede-${idSede}`);
    const boton = event.target;

    const esAdminActualmente = badgeRol.classList.contains('admin');

    if (!esAdminActualmente) {
        badgeRol.textContent = 'Barbero + Admin';
        badgeRol.classList.remove('barbero');
        badgeRol.classList.add('admin');

        boton.textContent = 'Quitar Admin';
        boton.classList.add('revoke');

        if (etiquetaAdminSede) {
            etiquetaAdminSede.textContent = `✂️ ${nombreTrabajador} (Barbero)`;
        }
    } else {
        badgeRol.textContent = 'Barbero';
        badgeRol.classList.remove('admin');
        badgeRol.classList.add('barbero');

        boton.textContent = 'Hacer Admin de Sede';
        boton.classList.remove('revoke');

        if (etiquetaAdminSede) {
            etiquetaAdminSede.textContent = '👤 Propietario (Tú)';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar iniciales del propietario desde localStorage
    const usuarioGuardado = localStorage.getItem('usuarioBARVEX');
    if (usuarioGuardado) {
        const datos = JSON.parse(usuarioGuardado);
        if (datos.nombres && datos.apellidos) {
            const iniciales = (datos.nombres[0] + datos.apellidos[0]).toUpperCase();
            const avatar = document.getElementById('avatarPropietario');
            if (avatar) avatar.textContent = iniciales;
        }
    }

    // 2. Registrar una nueva barbería desde el modal
    const formNuevaBarberia = document.getElementById('formNuevaBarberia');
    if (formNuevaBarberia) {
        formNuevaBarberia.addEventListener('submit', function (e) {
            e.preventDefault();
            contadorSedes++;

            const nombre = document.getElementById('nuevaNombre').value.trim();
            const direccion = document.getElementById('nuevaDireccion').value.trim();
            const telefono = document.getElementById('nuevaTelefono').value.trim();
            const membresia = document.getElementById('nuevaMembresia').value;
            const nombreEscapado = nombre.replace(/'/g, "\\'");

            const contenedor = document.getElementById('contenedorSedes');
            const nuevaCard = document.createElement('article');
            nuevaCard.className = 'owner-shop-card';
            nuevaCard.setAttribute('data-id', contadorSedes);

            nuevaCard.innerHTML = `
                <div class="shop-card-top">
                    <img src="Imagenes/barberia1.jpg" alt="${nombre}" class="shop-thumb">
                    <div class="shop-header-info">
                        <div class="shop-title-badges">
                            <h3>${nombre}</h3>
                            <span class="membership-badge activa">${membresia}</span>
                        </div>
                        <p class="shop-detail">📍 ${direccion}</p>
                        <p class="shop-detail">
                            📞 ${telefono} &nbsp;|&nbsp; 🕒 <span id="horario-sede-${contadorSedes}">Por definir</span>
                            <button type="button" class="btn-edit-inline" onclick="abrirModalHorario(${contadorSedes}, '${nombreEscapado}')">Editar</button>
                        </p>
                    </div>
                </div>

                <div class="shop-admin-box">
                    <div>
                        <span class="admin-label">ADMINISTRADOR ASIGNADO DE ESTA SEDE</span>
                        <p class="admin-current" id="admin-sede-${contadorSedes}">👤 Propietario (Tú)</p>
                    </div>
                    <button type="button" class="btn-outline-sm" onclick="abrirModalAdmin(${contadorSedes}, '${nombreEscapado}')">
                        Cambiar Admin
                    </button>
                </div>

                <div class="shop-card-actions">
                    <a href="admin_barberia.html" class="btn-gold-block">Gestionar sede (Servicios, Citas y Caja)</a>
                </div>
            `;

            contenedor.appendChild(nuevaCard);

            // Actualizar contador KPI
            const kpiTotal = document.getElementById('kpiTotalBarberias');
            if (kpiTotal) kpiTotal.textContent = contadorSedes;

            // Cerrar modal y limpiar formulario
            const modalElement = document.getElementById('modalNuevaBarberia');
            bootstrap.Modal.getInstance(modalElement).hide();
            formNuevaBarberia.reset();
        });
    }

    // 3. Guardar asignación de administrador desde el modal
    const formAsignarAdmin = document.getElementById('formAsignarAdmin');
    if (formAsignarAdmin) {
        formAsignarAdmin.addEventListener('submit', function (e) {
            e.preventDefault();
            const idSede = document.getElementById('sedeIdSeleccionada').value;
            const nuevoAdmin = document.getElementById('selectNuevoAdmin').value;

            const etiqueta = document.getElementById(`admin-sede-${idSede}`);
            if (etiqueta) {
                etiqueta.textContent = nuevoAdmin;
            }

            const modalElement = document.getElementById('modalAsignarAdmin');
            bootstrap.Modal.getInstance(modalElement).hide();
        });
    }

    // 4. Guardar horario de atención editado desde el modal (días libres)
    const formEditarHorario = document.getElementById('formEditarHorario');
    if (formEditarHorario) {
        formEditarHorario.addEventListener('submit', function (e) {
            e.preventDefault();

            const checkboxes = document.querySelectorAll('#selectorDiasSemana input[type="checkbox"]:checked');
            if (checkboxes.length === 0) {
                alert('Debes seleccionar al menos un día de atención.');
                return;
            }

            const diasSeleccionados = Array.from(checkboxes).map(cb => ({
                nombre: cb.value,
                orden: parseInt(cb.getAttribute('data-orden'), 10)
            }));

            // Detectar si los días marcados son consecutivos (ej. Lun a Sáb) o alternos (ej. Lun, Mié, Vie)
            let sonConsecutivos = diasSeleccionados.length > 1;
            for (let i = 1; i < diasSeleccionados.length; i++) {
                if (diasSeleccionados[i].orden !== diasSeleccionados[i - 1].orden + 1) {
                    sonConsecutivos = false;
                    break;
                }
            }

            const textoDias = sonConsecutivos
                ? `${diasSeleccionados[0].nombre}-${diasSeleccionados[diasSeleccionados.length - 1].nombre}`
                : diasSeleccionados.map(d => d.nombre).join(', ');

            const idSede = document.getElementById('sedeIdHorario').value;
            const apertura = document.getElementById('horaApertura').value;
            const cierre = document.getElementById('horaCierre').value;

            const spanHorario = document.getElementById(`horario-sede-${idSede}`);
            if (spanHorario) {
                spanHorario.textContent = `${textoDias} ${apertura} - ${cierre}`;
            }

            const modalElement = document.getElementById('modalEditarHorario');
            bootstrap.Modal.getInstance(modalElement).hide();
        });
    }
});