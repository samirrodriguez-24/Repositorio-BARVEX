const CUENTAS_DEMO = {
    'cliente@barvex.com': {
        nombres: 'Juan Pablo',
        apellidos: 'Ramírez',
        correo: 'cliente@barvex.com',
        rol: 'cliente',
        destino: 'Cliente.html'
    },
    'propietario@barvex.com': {
        nombres: 'Carlos',
        apellidos: 'Mendoza',
        correo: 'propietario@barvex.com',
        rol: 'propietario',
        destino: 'Propietario.html'
    },
    'barbero@barvex.com': {
        nombres: 'Andrés',
        apellidos: 'Gómez',
        correo: 'barbero@barvex.com',
        rol: 'barbero',
        especialidad: 'Degradados y Barba',
        nombre_barberia: "The Gentleman's Cut",
        esAdminSede: false,
        destino: 'Babero.html'
    },
    'admin@barvex.com': {
        nombres: 'Mateo',
        apellidos: 'Silva',
        correo: 'admin@barvex.com',
        rol: 'barbero',
        especialidad: 'Fade y Perfilado',
        nombre_barberia: "The Gentleman's Cut",
        esAdminSede: true,
        destino: 'admin_barberia.html'
    }
};

function resolverDestinoPorRol(rol, esAdminSede = false) {
    if (rol === 'propietario') return 'Propietario.html';
    if (rol === 'barbero') return esAdminSede ? 'admin_barberia.html' : 'Babero.html';
    if (rol === 'admin_sede') return 'admin_barberia.html';
    return 'Cliente.html';
}

function mostrarAlertaLogin(mensaje, incluirRegistro = false) {
    let alerta = document.getElementById('alertaLoginBARVEX');
    const formLogin = document.querySelector('.login-right form') || document.querySelector('form');

    if (!alerta && formLogin) {
        alerta = document.createElement('div');
        alerta.id = 'alertaLoginBARVEX';
        alerta.className = 'alert alert-danger mt-3';
        alerta.setAttribute('role', 'alert');
        alerta.style.backgroundColor = 'rgba(239, 68, 68, 0.14)';
        alerta.style.border = '1px solid rgba(239, 68, 68, 0.45)';
        alerta.style.color = '#FCA5A5';
        alerta.style.fontSize = '13.5px';
        alerta.style.borderRadius = '8px';
        formLogin.appendChild(alerta);
    }

    if (alerta) {
        alerta.innerHTML = incluirRegistro
            ? `${mensaje} <a href="registro.html" style="color:#E5C261; font-weight:700; text-decoration:underline;">Crear cuenta aquí</a>.`
            : mensaje;
        alerta.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const formLogin = document.querySelector('.login-right form') || document.querySelector('form');
    if (!formLogin) return;

    formLogin.addEventListener('submit', function (e) {
        e.preventDefault();

        const inputUsuario = document.getElementById('usuario');
        const inputContrasena = document.getElementById('contrasena');

        const correo = inputUsuario ? inputUsuario.value.trim().toLowerCase() : '';
        const clave = inputContrasena ? inputContrasena.value.trim() : '';

        if (!correo || !clave) {
            mostrarAlertaLogin('Por favor ingresa tu correo y contraseña.');
            return;
        }

        // 1. Buscar en cuentas demo
        if (CUENTAS_DEMO[correo]) {
            const cuentaDemo = CUENTAS_DEMO[correo];
            if (cuentaDemo.clave && cuentaDemo.clave !== clave) {
                mostrarAlertaLogin('Contraseña incorrecta para esta cuenta.');
                return;
            }
            const sesion = { ...cuentaDemo, clave };
            localStorage.setItem('usuarioBARVEX', JSON.stringify(sesion));
            window.location.href = sesion.destino;
            return;
        }

        // 2. Buscar en usuarios registrados desde registro.html
        const registrados = JSON.parse(localStorage.getItem('usuariosRegistradosBARVEX') || '[]');
        let usuarioEncontrado = registrados.find(
            u => u.correo && u.correo.toLowerCase() === correo
        );

        // Compatibilidad con un único usuario guardado previamente en usuarioBARVEX
        if (!usuarioEncontrado) {
            const unicoUsuario = JSON.parse(localStorage.getItem('usuarioBARVEX') || 'null');
            if (unicoUsuario && unicoUsuario.correo && unicoUsuario.correo.toLowerCase() === correo) {
                usuarioEncontrado = unicoUsuario;
            }
        }

        if (!usuarioEncontrado) {
            mostrarAlertaLogin('Este correo no está registrado en BARVEX.', true);
            return;
        }

        if (usuarioEncontrado.clave && usuarioEncontrado.clave !== clave) {
            mostrarAlertaLogin('Contraseña incorrecta.');
            return;
        }

        const destino = resolverDestinoPorRol(usuarioEncontrado.rol, usuarioEncontrado.esAdminSede);
        const sesionActiva = { ...usuarioEncontrado, destino };
        localStorage.setItem('usuarioBARVEX', JSON.stringify(sesionActiva));
        window.location.href = destino;
    });
});