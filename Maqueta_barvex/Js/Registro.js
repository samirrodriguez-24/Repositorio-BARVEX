function seleccionarRol(rol, boton) {
    // 1. Guardar el rol elegido en el campo oculto
    const inputRol = document.getElementById('rol_seleccionado');
    if (inputRol) {
        inputRol.value = rol;
    }

    // 2. Actualizar estado visual de los botones
    document.querySelectorAll('.role-btn').forEach(btn => btn.classList.remove('active'));
    if (boton) {
        boton.classList.add('active');
    }

    // 3. Referencias a contenedores y controles
    const divPropietario = document.getElementById('campos-propietario');
    const divBarbero = document.getElementById('campos-barbero');
    const btnSubmit = document.getElementById('btn-submit-registro');

    const inputsPropietario = divPropietario ? divPropietario.querySelectorAll('input[type="text"]') : [];
    const selectBarbero = document.getElementById('id_barberia');
    const inputEspecialidad = document.getElementById('especialidad');

    // 4. Ocultar secciones extra y limpiar 'required'
    if (divPropietario) divPropietario.style.display = 'none';
    if (divBarbero) divBarbero.style.display = 'none';
    inputsPropietario.forEach(input => input.required = false);
    if (selectBarbero) selectBarbero.required = false;
    if (inputEspecialidad) inputEspecialidad.required = false;

    // 5. Configurar según el rol seleccionado
    switch (rol) {
        case 'propietario':
            if (divPropietario) divPropietario.style.display = 'block';
            inputsPropietario.forEach(input => input.required = true);
            if (btnSubmit) btnSubmit.textContent = 'Registrar Propietario y Barbería';
            break;

        case 'barbero':
            if (divBarbero) divBarbero.style.display = 'block';
            if (selectBarbero) selectBarbero.required = true;
            if (inputEspecialidad) inputEspecialidad.required = true;
            if (btnSubmit) btnSubmit.textContent = 'Crear cuenta de Barbero';
            break;

        case 'cliente':
        default:
            if (btnSubmit) btnSubmit.textContent = 'Crear cuenta';
            break;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const formRegistro = document.getElementById('form-registro');
    if (!formRegistro) return;

    formRegistro.addEventListener('submit', function (e) {
        const contrasena = document.getElementById('contrasena').value;
        const confirmar = document.getElementById('confirmar_contrasena').value;
        const rol = document.getElementById('rol_seleccionado').value;

        // Validar que ambas contraseñas coincidan
        if (contrasena !== confirmar) {
            e.preventDefault();
            alert('Las contraseñas no coinciden. Por favor, verifícalas.');
            document.getElementById('confirmar_contrasena').focus();
            return;
        }

        // Capturar datos comunes de la tabla Persona
        const datosBase = {
            doc: document.getElementById('doc').value.trim(),
            nombres: document.getElementById('nombres').value.trim(),
            apellidos: document.getElementById('apellidos').value.trim(),
            correo: document.getElementById('correo').value.trim().toLowerCase(),
            telefono: document.getElementById('telefono').value.trim(),
            clave: contrasena,
            rol: rol
        };

        let usuarioFinal = { ...datosBase };
        let destino = 'Cliente.html';

        if (rol === 'propietario') {
            usuarioFinal = {
                ...datosBase,
                barberiaInicial: {
                    nombre: document.getElementById('nombre_barberia').value.trim(),
                    direccion: document.getElementById('direccion_barberia').value.trim(),
                    telefono: document.getElementById('telefono_barberia').value.trim(),
                    horario: 'Por definir',
                    esAdminInicial: document.getElementById('propietario_admin').checked
                }
            };
            destino = 'Propietario.html';
        } else if (rol === 'barbero') {
            const selectBarberia = document.getElementById('id_barberia');
            const nombreBarberia = selectBarberia.options[selectBarberia.selectedIndex].text;

            usuarioFinal = {
                ...datosBase,
                id_barberia: selectBarberia.value,
                nombre_barberia: nombreBarberia,
                especialidad: document.getElementById('especialidad').value.trim(),
                esAdminSede: false
            };
            destino = 'Babero.html';
        }

        e.preventDefault();

        // Guardar en el arreglo de usuarios registrados para validar en Iniciarsesion.js
        const listaUsuarios = JSON.parse(localStorage.getItem('usuariosRegistradosBARVEX') || '[]');
        const indiceExistente = listaUsuarios.findIndex(
            u => u.correo && u.correo.toLowerCase() === usuarioFinal.correo.toLowerCase()
        );

        if (indiceExistente !== -1) {
            listaUsuarios[indiceExistente] = usuarioFinal;
        } else {
            listaUsuarios.push(usuarioFinal);
        }

        localStorage.setItem('usuariosRegistradosBARVEX', JSON.stringify(listaUsuarios));
        localStorage.setItem('usuarioBARVEX', JSON.stringify(usuarioFinal));

        window.location.href = destino;
    });
});