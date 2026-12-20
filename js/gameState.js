/* 
   PEHUAJÓ - Estructura de datos inicial

   defaultGameState es un objeto literal con todos los datos de una partida nueva:
     - player: los datos de Manuelita (la protagonista)
     - map: las salas (rooms) y los enemigos (enemies)

   Cada sala tiene 4 salidas: north, south, east y west.
   Cada salida guarda el id de la sala a la que se llega por ahí.
   Si por ese punto cardinal no se puede ir a ninguna sala se le asigna el valor -1
   
   Las propiedades del objeto son las del pdf. 
   
   A player (Manuelita) se le añaden las propiedades booleanas: umbrella y scarf. 
   Y la propiedad img para mostrar también su imagen aunque no lo pida el enunciado.

   En los enemigos se añade la propiedad 'type' según el tipo de enemigo: tierra, aire, agua dulce o agua salada.

   El mapa sigue el diseño de las 9 salas creadas: plaza pehuajó, albergue de perros, laguna de sapos, 
   estación de tren, cielo tormenta, barco pirata, mar de delfines, boutique de paris y gran pasarela.
 
*/

// Ruta a la carpeta de las imagenes de fondo
const RUTA_FONDO = 'assets/img/fondo/';
// Ruta a la carpeta de las imágenes de los enemigos
const RUTA_ENEMIGOS = 'assets/img/enemigos/';
// Ruta a la carpeta de las imágenes de manuelita (diferentes planos)
const RUTA_MANUELITA = 'assets/img/manuelita/';

// Objeto literal principal
const defaultGameState = {


    /* Personaje principal: Manuelita
       Los valores de vida, fuerza, defensa, bonos, oro y pociones son
       provisionales 
    */
    
    // Propiedad jugador, que a su vez es un objeto literal con 9 + 3 propiedades
    player: {
        name: 'Manuelita',
        health: 100,        // Salud
        strength: 10,       // Fuerza base
        strengthBonus: 0,   // Bono de fuerza por objeto (el paraguas de viaje)
        defense: 5,         // Defensa base
        defenseBonus: 0,    // Bono de defensa por objeto (la bufanda de lana)
        currentRoom: 1,     // Empieza en la Plaza de Pehuajó
        gold: 15,           // Oro (monedas)
        potions: 0,         // Alfajores para recuperar salud
        umbrella: false,   // Guardo si tiene el paraguas o no, por defecto no, es booleano
        scarf: false,       // Guardo si tiene la bufanda o no, por defecto no, es booleano
        img: 'manuelita.png'

    },

    // Propiedad mapa, que a su vez es un objeto literal con otros 2 arrrays de objetos (rooms y enemies) que poseen propiedades 
    map: {
        /* 9 salas: 
             - Zona libre (1 a 5): se puede ir y venir.
             - Tramo lineal (6 a 9): aparece bloqueado hasta conseguir los requisitos. Una vez desbloqueado
             ya no se puede volver a la zona libre, es decir, se gestiona la ida y vuelta dentro del tramo.

           Cada salida guarda el id de la sala vecina o -1 si no hay.
           Las salas se buscan por su id. */
        
        // Propiedad rooms, que es un array de objetos literales de tipo room que tienen sus 10 propiedades
        rooms: [
            {
                id: 1,
                name: 'Plaza de Pehuajó',
                description: 'Plaza principal de Pehuajó, bonita y primaveral 🌈 Huele a pan recién horneado 🥖 ' + 'La panadería vende alfajores 🫓 por si a Manuelita le entra el hambre.',
                monsterProb: 0,        // Sin monstruos
                isShop: true,          // Panadería: alfajores
                north: -1,             // NO hay sala al norte
                south: 5,              // Cielo de Tormenta
                east: -1,              // NO hay sala al este
                west: 2,               // Albergue de Perros
                img: 'plaza-pehuajo.png'
            },
            {
                id: 2,
                name: 'Albergue de Perros',
                description: 'Ladridos por todas partes.. 🐶 Los pitbulls del albergue tienen hambre... ten cuidado !!! ' + 'quizás se calmen si les das alfajores.',
                monsterProb: 0.5,     // Ponemos siempre 0.5 para todas las salas con enemigos/monstruos, ya se gestionará en el futuro
                isShop: false,        // NO es una tienda
                north: -1,             // NO hay sala norte
                south: 4,              // Estación de tren
                east: 1,               // Plaza de Pehuajó
                west: 3,               // Laguna de Pehuajó
                img: 'albergue.png'
            },
            {
                id: 3,
                name: 'Laguna de Pehuajó',
                description: 'Una laguna tranquila llena de juncos 🥬 Los sapos saltones croan y no son muy amigables.. 🐸' + 'Fijate si alguien olvidó algún articulo en la orilla ☂️',
                monsterProb: 0.5,
                isShop: false,          // NO es tienda
                north: -1,              // NO hay sala al norte
                south: -1,              // NO hay sala al sur
                east: 2,               // Albergue de Perros
                west: -1,              // NO hay sala al oeste
                img: 'laguna.png'
            },
            {
                id: 4,
                name: 'Estación de tren',
                description: 'La estación de Pehuajó 🚂,un andén con bancos de madera y un quiosco que vende ' + 'alfajores y bufandas de lana para el viaje 🧣',
                monsterProb: 0,        // Sin monstruos
                isShop: true,          // Es una tienda. Vende alfajores y otros articulos.
                north: 2,              // Albergue de Perros
                south: -1,             // NO hay sala al sur
                east: 5,               // Cielo de Tormenta
                west: -1,               // NO hay sala al oeste
                img: 'estacion.png'
            },
            {
                id: 5,
                name: 'Cielo de Tormenta',
                description: 'Tras un arco de piedra, un acantilado sobre el mar embravecido y un globo atado a un poste...🎈' + 'Si Manuelita quiere coger ese globo' +
                ' y poner rumbo a cumplir su sueño en París debe recolectar: un alfajor, una bufanda y un paraguas. La tempestad es brava y sin esto Manuelita no sobrevivirá a su aventura ⛈️',
                monsterProb: 0.5,        // 0 mientras no se sube al globo (al subir: 0.5)
                isShop: false,         // NO es una tienda
                north: 1,              // Plaza de Pehuajó
                south: 6,              // Barco Pirata (solo con bufanda, paraguas y 1 alfajor)
                east: -1,              // NO hay sala al este
                west: 4,               // Estación de tren
                img: 'cielo-tormenta.png'
            },
            {
                id: 6,
                name: 'Barco Pirata',
                description: 'El globo ha caído al mar, junto a un barco pirata 🏴‍☠️' + 'Las ratas corretean por la cubierta 🐀. Desde aquí ya NO se puede volver a casa.',
                monsterProb: 0.5,
                isShop: false,          // NO es una tienda
                north: -1,             // Sin vuelta: punto de NO RETORNO
                south: -1,             // NO hay sala al sur
                east: 7,               // Mar de los Delfines
                west: -1,              // NO hay sala al oeste
                img: 'barco-pirata.png'
            },
            {
                id: 7,
                name: 'Mar de los Delfines',
                description: 'Has caído en un mar de delfines.. 🐬 que suerte !!' + ' Son muy simpáticos y se ofrecen a llevarte hasta París ✨, ' + 'pero unos pulpos enredones no te lo van a poner tan sencillo 🐙',
                monsterProb: 0.5,
                isShop: false,
                north: 8,              // Boutique de París
                south: -1,             // NO hay sala al sur
                east: -1,              // NO hay sala al este
                west: 6,               // Barco Pirata
                img: 'mar-delfines.png'
            },
            {
                id: 8,
                name: 'Boutique de París',
                description: 'Has llegado a PARÍS 🗼. Vestidos, sombreros y espejos dorados 🛍️ Aquí te han fichado como modelo... 👠' + 'y entre tantos papeles puede que haya algo escondido 📜',
                monsterProb: 0,        // Sin monstruos
                isShop: true,          // Vende pociones y se encuentra el contrato
                north: 9,              // Gran Pasarela
                south: 7,              // Mar de los Delfines
                east: -1,
                west: -1,
                img: 'boutique.png'
            },
            {
                id: 9,
                name: 'Gran Pasarela',
                description: 'Focos, flashes y un público enorme 📸. Al final de la pasarela..' + ' François te espera 💼',
                monsterProb: 1,        // Siempre está el jefe
                isShop: false,
                north: -1,              // NO hay sala al norte
                south: 8,              // Boutique de París
                east: -1,              // NO hay sala al este
                west: -1,              // NO hay sala al oeste
                img: 'gran-pasarela.png'
            }
        ],

        // Enemigos, en el orden en que aparecen en el viaje. Sus valores de vida, fuerza y defensa son provisionales.
        // Propiedad enemigos, que es un array de objetos literales de tipo enemy que tienen sus propiedades 7 + 2 (id y type)
        // El enunciado no lo pide expresamente, pero considero que es mejor asociarles un id a cada uno también. Más en mi caso que cada enemigo
        // tiene sentido en una sala concreta no en cualquier
        enemies: [
            {
                id: 1,
                name: 'Pitbull',
                type: 'tierra',
                isBoss: false,
                description: 'Ladran mucho, pero en el fondo solo tienen hambre. ' + 'Viven en el Albergue de Perros y se calman si le das un alfajor.',
                health: 30,
                strength: 9,
                defense: 3,
                img: 'pitbull.png'
            },
            {
                id: 2,
                name: 'Sapo saltón',
                type: 'agua-dulce',
                isBoss: false,
                description: 'No paran de croar y dar saltos en la Laguna de Pehuajó. ' + 'Se interponen entre tú y el objeto que hay en la orilla.',
                health: 35,
                strength: 10,
                defense: 4,
                img: 'sapo.png'
            },
            {
                id:3,
                name: 'Nubarrón gruñón',
                type: 'aire',
                isBoss: false,
                description: 'Una nube negra con muy mal genio que lanza granizo y rayos ' + 'Aparece en Cielo Tormenta cuando subes al globo.',
                health: 40,
                strength: 12,
                defense: 5,
                img: 'nubarron.png'
            },
            {
                id:4,
                name: 'Rata pirata',
                type: 'agua-salada',
                isBoss: false,
                description: 'Rata con parche en el ojo que quiere quedarse con tus alfajores. ' + 'Vive en el Barco Pirata.',
                health: 45,
                strength: 14,
                defense: 6,
                img: 'rata.png'
            },
            {
                id:5,
                name: 'Pulpo enredón',
                type: 'agua-salada',
                isBoss: false,
                description: 'Con sus ocho brazos lo enreda todo y pretende llevarte a las profundidades del océano. Vive en el Mar de los Delfines.',
                health: 50,
                strength: 15,
                defense: 7,
                img: 'pulpo.png'
            },
            {
                id:6,
                name: 'François',
                type: 'tierra',
                isBoss: true,          // El único jefe del juego
                description: 'El agente embaucador, chaqueta amarilla, corbata roja, descarado y teatral. ' + 'A golpes no hay manera de acabar con el, hay que desenmascararlo.',
                health: 120,
                strength: 20,
                defense: 99,
                img: 'francois.png'
            }
        ]
    }
};

// MOSTRAR DATOS 

// Mostrar todos los datos de Manuelita sacados del default y player

function showManuelita() {

    // Variables de impresión
    let output = document.getElementById('manuelita-datos');

    // Accedemos al objeto player y lo guardamos
    const player = defaultGameState.player;

    // Creo el template de impresión usando directamente las propiedades
    let template = `
        <u>DATOS DEL HÉROE/PROTAGONISTA</u><br>
        Nombre: ${player.name}<br>
        Salud: ${player.health}<br>
        Fuerza: ${player.strength}<br>
        Fuerza Bonus: ${player.strengthBonus} <br>
        Defensa: ${player.defense}<br>
        Defensa Bonus: ${player.defenseBonus} <br>
        Oro: ${player.gold} monedas<br>
        Alfajores: ${player.potions}<br>
        Paraguas: ${player.umbrella ? 'Sí' : 'No'}<br>
        Bufanda: ${player.scarf ? 'Sí' : 'No'}
    `;

    // Metemos el template dentro del elemento del HTML
    output.innerHTML = template;

    // Como tengo ya generada la imagen de Manuelita, la muestro también

    // Buscamos la etiqueta <img> del héroe
    let imagen = document.getElementById('manuelita-img');
    // Ruta de la imagen
    imagen.src = RUTA_MANUELITA + player.img;
    // Texto alternativo con el nombre de la sala 
    imagen.alt = player.name;
}

// Creamos una función que devuelve un número aleatorio
function random(min,max){
        return Math.floor(Math.random() * (max-min+1))+min;
}

// Creamos un diccionario clave-valor de las etiquetas de cada campo en español para las salas
const etiquetas = {
    id: 'Id',
    name: 'Nombre',
    description: 'Descripción',
    monsterProb: 'Probabilidad de Enemigo',
    isShop: '¿Es tienda?',
    north: 'Norte',
    south: 'Sur',
    east: 'Este',
    west: 'Oeste',
    img: 'Nombre imagen'
};


// Mostrar aleatoriamente una sala, sacando las salas de default y rooms
function showRoom(){

    // Variable de impresión
    let output=document.getElementById('sala-datos');

    // Rooms es un array de objetos, al ser una array empieza en la posición 0.
    // Es más cómodo acceder a las salas por la posición que por el id.
    // Igual que antes creamos la constante rooms (salas).
    const rooms = defaultGameState.map.rooms;

    // En este caso rooms es un array. Podemos extraer como antes con room.name etc..
    // O recorrer el objeto room e ir mostrándolo, vamos a hacer esta última opción que es más corta
    
    // Delimitamos la aleatoriedad por las posiciones del array de (0-8)
    const room = rooms[random(0, rooms.length - 1)];

    // Empezamos con el título
    let template = '<u>DATOS DE LA SALA</u><br>';   

    // Lo recorremos mostrando en cada vuelta el par clave-valor correspondiente
    for (let clave in room) {
        template += `${etiquetas[clave]}: ${room[clave]}<br>`;
    }

    // Imprimimos
    output.innerHTML = template;

    // Última parte, mostrar la imagen

    // Buscamos la etiqueta <img> de la sala
    let imagen = document.getElementById('sala-img');

    // Le asignamos la ruta: carpeta de fondos + nombre del archivo de la sala elegida
    // Para JS cada etiqueta HTML es un objeto así que podemos acceder a él con la sintaxis del punto
    imagen.src = RUTA_FONDO + room.img;

    // Texto alternativo con el nombre de la sala 
    imagen.alt = room.name;
}

// Mostrar aleatoriamente un enemigo, sacando los enemigos de default y enemies
function showEnemy() {

    // Variable de impresión
    let output = document.getElementById('enemigo-datos');

    // Cogemos la lista de enemigos y elegimos uno al azar
    const enemies = defaultGameState.map.enemies;
    const enemy = enemies[random(0, enemies.length - 1)];

    // Esta vez escribimos cada propiedad a mano sin usar un diccionario y sin recorrer el objeto enemy, 
    // sino accediendo a las propiedades como en showManuelita()
    let template = `
        <u>DATOS DEL ENEMIGO</u><br>
        Id: ${enemy.id}<br>
        Nombre: ${enemy.name}<br>
        Tipo: ${enemy.type}<br>
        ¿Es jefe?: ${enemy.isBoss ? 'Sí' : 'No'}<br>
        Descripción: ${enemy.description}<br>
        Salud: ${enemy.health}<br>
        Fuerza: ${enemy.strength}<br>
        Defensa: ${enemy.defense}<br>
        Nombre imagen: ${enemy.img}
    `;

    // Metemos el template en el HTML
    output.innerHTML = template;

    // Última parte, mostrar la imagen

    // Buscamos la etiqueta <img> del enemigo
    let imagen = document.getElementById('enemigo-img');

    // Le asignamos la ruta: carpeta de enemigos + nombre del archivo del enemigo elegido
    imagen.src = RUTA_ENEMIGOS + enemy.img;

    // Texto alternativo con el nombre del enemigo 
    imagen.alt = enemy.name;
}
