document.addEventListener('DOMContentLoaded', () => {
    const btnVerBarberias = document.getElementById('btnVerBarberias');
    if (!btnVerBarberias) return;

    btnVerBarberias.addEventListener('click', function (e) {
        e.preventDefault();

        let modalEl = document.getElementById('modalAccesoBarberias');
        if (!modalEl) {
            const modalHTML = `
                <div class="modal fade" id="modalAccesoBarberias" tabindex="-1" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content" style="background-color: #161616; border: 1px solid #C9A646; color: #F5F0DF; border-radius: 12px; text-align: center; padding: 15px;">
                            <div class="modal-header border-0 justify-content-end pb-0">
                                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                            </div>
                            <div class="modal-body pt-1 pb-4 px-4">
                                <h3 style="font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700; margin-bottom: 10px;">
                                    Inicia sesión o crea tu cuenta
                                </h3>
                                <p style="color: #9E9E9E; font-size: 14.5px; margin-bottom: 24px;">
                                    Para ver todas las barberías disponibles y agendar tu cita, ingresa con tu cuenta de BARVEX.
                                </p>
                                <div class="d-grid gap-2">
                                    <a href="Iniciarsesion.html" class="btn-gold" style="display: block; text-align: center; text-decoration: none;">
                                        Iniciar sesión
                                    </a>
                                    <a href="registro.html" class="btn-outline-sm" style="display: block; text-align: center; padding: 11px; text-decoration: none;">
                                        Registrarse
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            modalEl = document.getElementById('modalAccesoBarberias');
        }

        const modalBootstrap = new bootstrap.Modal(modalEl);
        modalBootstrap.show();
    });
});