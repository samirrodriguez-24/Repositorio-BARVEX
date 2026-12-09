function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function filtrarBarberias() {
    const filtroNombre = normalizarTexto(document.getElementById('inputNombre').value);
    const filtroUbicacion = normalizarTexto(document.getElementById('inputUbicacion').value);

    const tarjetas = document.querySelectorAll('.client-barberia-card');
    const mensajeSinResultados = document.getElementById('sinResultados');
    let visibles = 0;

    tarjetas.forEach(tarjeta => {
        const nombre = normalizarTexto(tarjeta.getAttribute('data-nombre') || '');
        const ubicacion = normalizarTexto(tarjeta.getAttribute('data-ubicacion') || '');
        const contenidoCompleto = normalizarTexto(tarjeta.textContent || '');

        // Coincidencia en el buscador principal (nombre, ciudad o servicio)
        const coincideNombre = filtroNombre === '' || 
                               nombre.includes(filtroNombre) || 
                               ubicacion.includes(filtroNombre) ||
                               contenidoCompleto.includes(filtroNombre);

        // Coincidencia en el buscador específico de ubicación
        const coincideUbicacion = filtroUbicacion === '' || 
                                  ubicacion.includes(filtroUbicacion);

        if (coincideNombre && coincideUbicacion) {
            tarjeta.style.display = 'flex';
            visibles++;
        } else {
            tarjeta.style.display = 'none';
        }
    });

    // Mostrar u ocultar mensaje si no hay coincidencias
    if (mensajeSinResultados) {
        mensajeSinResultados.style.display = visibles === 0 ? 'block' : 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Cargar iniciales del cliente en el avatar del navbar si existen en localStorage
    const usuarioGuardado = localStorage.getItem('usuarioBARVEX');
    if (usuarioGuardado) {
        const datos = JSON.parse(usuarioGuardado);
        if (datos.nombres && datos.apellidos) {
            const iniciales = (datos.nombres[0] + datos.apellidos[0]).toUpperCase();
            const avatar = document.querySelector('.user-avatar');
            if (avatar) avatar.textContent = iniciales;
        }
    }
});