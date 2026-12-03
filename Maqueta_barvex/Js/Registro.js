function seleccionarRol(rol, boton) {
    // 1. Guardar el rol elegido en el campo oculto
    const inputRol = document.getElementById('rol_seleccionado');
    if (inputRol) {
        inputRol.value = rol;
    }

    // 2. Actualizar el estado visual activo de los botones
    document.querySelectorAll('.role-btn').forEach(btn => btn.classList.remove('active'));
    if (boton) {
        boton.classList.add('active');
    }

    // 3. Referencias a los contenedores dinámicos y al botón de envío
    const divPropietario = document.getElementById('campos-propietario');
    const divBarbero = document.getElementById('campos-barbero');
    const btnSubmit = document.getElementById('btn-submit-registro');

    const inputsPropietario = divPropietario.querySelectorAll('input');
    const selectBarbero = document.getElementById('barberia_trabajo');

    // 4. Ocultar secciones extra por defecto y quitar 'required'
    divPropietario.style.display = 'none';
    divBarbero.style.display = 'none';
    inputsPropietario.forEach(input => input.required = false);
    selectBarbero.required = false;

    // 5. Mostrar campos y ajustar texto del botón según el rol
    switch (rol) {
        case 'propietario':
            divPropietario.style.display = 'block';
            inputsPropietario.forEach(input => input.required = true);
            btnSubmit.textContent = 'Registrar Barbería y Cuenta';
            break;

        case 'barbero':
            divBarbero.style.display = 'block';
            selectBarbero.required = true;
            btnSubmit.textContent = 'Crear cuenta de Barbero';
            break;

        case 'admin':
            btnSubmit.textContent = 'Guardar con perfil de Administrador';
            break;

        case 'cliente':
        default:
            btnSubmit.textContent = 'Crear cuenta';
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

        // Manejo del perfil de Administrador (modo frontend / sin PHP activo)
        if (rol === 'admin') {
            e.preventDefault();

            const datosAdmin = {
                nombre: document.getElementById('nombre').value.trim(),
                correo: document.getElementById('correo').value.trim(),
                telefono: document.getElementById('telefono').value.trim(),
                rol: 'admin'
            };

            localStorage.setItem('usuarioBARVEX', JSON.stringify(datosAdmin));
            window.location.href = 'admin.html';
        }
    });
});