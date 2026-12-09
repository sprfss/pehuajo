/* =============================================================
   PEHUAJÓ - Barra divisoria entre la escena y los mensajes

   Crea una barra en el hueco entre la escena y el chat. Al
   arrastrarla (con el ratón o con el dedo) cambia el alto de la
   escena, y el chat se queda con el espacio que sobra (eso lo
   reparte el CSS Grid). Los límites (alto mínimo y máximo) están
   en el CSS: min-height y max-height de .escena-juego.

   También se puede usar con el teclado (flechas arriba y abajo;
   con Mayúsculas va más rápido) y con doble clic la escena
   vuelve a su alto inicial.
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {
    const escena = document.querySelector('.escena-juego');
    const zona = document.querySelector('.columna-izquierda-arriba');

    // Si la página no tiene escena, no hacemos nada
    if (!escena || !zona) {
        return;
    }

    // ----- Crear la barra divisoria -----
    const divisor = document.createElement('div');
    divisor.className = 'divisor';
    divisor.tabIndex = 0;                                    // Se puede seleccionar con el tabulador
    divisor.setAttribute('role', 'separator');               // Para los lectores de pantalla
    divisor.setAttribute('aria-orientation', 'horizontal');
    divisor.setAttribute('aria-label', 'Cambiar el alto de la escena');
    divisor.title = 'Arrastra para cambiar el tamaño (doble clic: tamaño inicial)';
    zona.appendChild(divisor);

    // Cambia el alto de la escena (el CSS aplica el mínimo y el máximo)
    const cambiarAlto = (alto) => {
        escena.style.height = `${alto}px`;
    };

    // Alto actual de la escena en píxeles
    const altoActual = () => escena.getBoundingClientRect().height;

    // ----- Arrastrar con el ratón o con el dedo (Pointer Events) -----
    let inicioY = 0;        // Dónde empezó el arrastre
    let altoInicio = 0;     // Alto de la escena al empezar

    divisor.addEventListener('pointerdown', (evento) => {
        inicioY = evento.clientY;
        altoInicio = altoActual();
        // Captura el puntero: seguimos recibiendo el movimiento aunque salga de la barra
        divisor.setPointerCapture(evento.pointerId);
        divisor.classList.add('arrastrando');
        evento.preventDefault();
    });

    divisor.addEventListener('pointermove', (evento) => {
        // Solo si estamos arrastrando
        if (!divisor.hasPointerCapture(evento.pointerId)) {
            return;
        }
        cambiarAlto(altoInicio + (evento.clientY - inicioY));
    });

    const soltar = (evento) => {
        if (divisor.hasPointerCapture(evento.pointerId)) {
            divisor.releasePointerCapture(evento.pointerId);
        }
        divisor.classList.remove('arrastrando');
        // Si se ha arrastrado más allá del límite, nos quedamos con el alto real
        cambiarAlto(altoActual());
    };

    divisor.addEventListener('pointerup', soltar);
    divisor.addEventListener('pointercancel', soltar);

    // ----- Teclado: flechas arriba y abajo -----
    divisor.addEventListener('keydown', (evento) => {
        const paso = evento.shiftKey ? 60 : 20;   // Con Mayúsculas, pasos más grandes

        if (evento.key === 'ArrowUp') {
            cambiarAlto(altoActual() - paso);
            evento.preventDefault();
        } else if (evento.key === 'ArrowDown') {
            cambiarAlto(altoActual() + paso);
            evento.preventDefault();
        }
    });

    // ----- Doble clic: vuelve al alto inicial del CSS -----
    divisor.addEventListener('dblclick', () => {
        escena.style.removeProperty('height');
    });
});
