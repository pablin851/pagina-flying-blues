
// =====================================
// SCROLL SUAVE A LAS BIOGRAFÍAS
// =====================================

document.addEventListener('DOMContentLoaded', () => {

    const enlaces = document.querySelectorAll('a[href^="#bio-"]');

    enlaces.forEach(enlace => {

        enlace.addEventListener('click', (e) => {

            const destino = enlace.getAttribute('href');
            const elemento = document.querySelector(destino);

            if (elemento) {

                e.preventDefault();

                elemento.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });

            }

        });

    });

});
