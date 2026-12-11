
// ===== BOTONES DE DIRECCIÓN DE EVENTOS =====

document.querySelectorAll('.btn-entradas').forEach(boton => {

    boton.addEventListener('click', function(event) {

        event.preventDefault();

        const evento = this.dataset.evento;
        const direccion = this.dataset.direccion;

        // Comprobar que exista una dirección
        if (!direccion) {
            alert('No hay una dirección disponible para este evento.');
            return;
        }

        // Crear búsqueda para Google Maps
        const busqueda = `${evento}, ${direccion}`;

        const urlMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`;

        // Abrir Google Maps en otra pestaña
        window.open(urlMaps, '_blank', 'noopener,noreferrer');

    });

});
