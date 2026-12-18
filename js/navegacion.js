/* =============================================================
   PEHUAJÓ - Moverse entre las salas (versión de prueba)

   Da función a los botones Norte, Sur, Este y Oeste para ir de
   una sala a otra y ver cómo quedan los fondos. Al cambiar de
   sala se actualizan:
     - el fondo de la escena (.fondo-sala) y su texto alternativo,
     - el cartel de madera con el nombre (.nombre-sala),
     - la descripción del lugar en el chat (.texto-juego),
     - el mapa: el halo de la sala actual (.foco-sala.actual) y el
       desbloqueo de las salas del tramo lineal (6 a 9).
   Si por una dirección no hay camino (-1, rickastley), sale un
   aviso en el chat y Manuelita no se mueve.

   Todavía no comprueba los requisitos para subir al globo
   (5 → 6): eso irá en el juego de verdad (DWEC).

   Necesita que antes se haya cargado js/gameState.js.
   ============================================================= */

// Carpeta de los fondos (en gameState.js solo va el nombre del archivo)
const RUTA_FONDOS = './assets/img/imagenes-fondo/';

// Nombre de cada dirección para los avisos del chat
const NOMBRES_DIRECCION = {
    north: 'el norte',
    south: 'el sur',
    east: 'el este',
    west: 'el oeste'
};

document.addEventListener('DOMContentLoaded', () => {
    const salas = defaultGameState.map.rooms;
    const sinCamino = defaultGameState.rickastley;

    // Elementos de la página que vamos a cambiar
    const fondo = document.querySelector('.fondo-sala');
    const cartel = document.querySelector('.nombre-sala');
    const chat = document.querySelector('.texto-juego');

    // Sala donde está Manuelita (empieza donde diga el estado inicial)
    let salaActual = defaultGameState.player.currentRoom;

    // Busca una sala por su id
    const buscarSala = (id) => salas.find((sala) => sala.id === id);

    /* ----- Precarga de los fondos -----
       Creamos un objeto Image por sala y le damos su ruta: el navegador
       descarga la imagen y la guarda en caché. Así, al cambiar de sala
       el fondo aparece al momento, sin esperar a que se descargue */
    for (const sala of salas) {
        const imagen = new Image();
        imagen.src = RUTA_FONDOS + sala.img;
    }

    // Añade un mensaje al chat (título y texto) y baja el scroll hasta él
    const escribirEnChat = (titulo, texto) => {
        const h3 = document.createElement('h3');
        h3.textContent = titulo;
        const p = document.createElement('p');
        p.textContent = texto;
        chat.append(h3, p);
        chat.scrollTop = chat.scrollHeight;
    };

    // Actualiza el mapa: halo en la sala actual y desbloqueo del tramo lineal
    const actualizarMapa = (id) => {
        // Quitamos el halo de la sala anterior y lo ponemos en la nueva
        document.querySelectorAll('.foco-sala.actual').forEach((foco) => {
            foco.classList.remove('actual');
        });
        const foco = document.querySelector(`.foco-sala[data-sala="${id}"]`);
        if (foco) {
            foco.classList.add('actual');
            foco.classList.remove('sin-descubrir');   // Su cartel ya enseña el nombre
        }

        // Si la sala tiene capa oculta (salas 6 a 9), la escondemos: se ve el dibujo
        const capa = document.querySelector(`.capa-oculta[data-sala="${id}"]`);
        if (capa) {
            capa.classList.add('oculto');
        }
    };

    // Muestra una sala: fondo, cartel, descripción y mapa
    const mostrarSala = (id) => {
        const sala = buscarSala(id);

        fondo.src = RUTA_FONDOS + sala.img;
        fondo.alt = sala.name;
        cartel.textContent = sala.name;

        escribirEnChat('Descripción del lugar', `${sala.name}. ${sala.description}`);
        actualizarMapa(id);
    };

    // Intenta moverse en una dirección (north, south, east o west)
    const moverse = (direccion) => {
        const destino = buscarSala(salaActual)[direccion];

        if (destino === sinCamino) {
            escribirEnChat('Aviso', `Hacia ${NOMBRES_DIRECCION[direccion]} no hay camino. ¡Por ahí no se puede ir!`);
            return;
        }

        salaActual = destino;
        mostrarSala(salaActual);
    };

    // ----- Botones de dirección -----
    document.querySelector('.boton-norte').addEventListener('click', () => moverse('north'));
    document.querySelector('.boton-sur').addEventListener('click', () => moverse('south'));
    document.querySelector('.boton-este').addEventListener('click', () => moverse('east'));
    document.querySelector('.boton-oeste').addEventListener('click', () => moverse('west'));

    // ----- Al cargar la página -----
    // Vaciamos los mensajes de ejemplo del chat y mostramos la sala inicial (la Plaza)
    chat.replaceChildren();
    mostrarSala(salaActual);
});
