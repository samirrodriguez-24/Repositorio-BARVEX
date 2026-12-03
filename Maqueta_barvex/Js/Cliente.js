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