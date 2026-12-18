/* =============================================================
   PEHUAJÓ - Estructura de datos inicial

   defaultGameState es un objeto literal con todos los datos de
   una partida nueva:
     - player: los datos de Manuelita (la protagonista)
     - map: las salas (rooms) y los enemigos (enemies)

   Cada sala tiene 4 salidas: north, south, east y west.
   Cada salida guarda el id de la sala a la que se llega por ahí.
   Si por ese punto cardinal no se puede ir a ninguna sala se le asigna el valor -1
   
   Las propiedas del objeto son las del pdf y en los enemigos se añade 
   la propiedad 'type' según el tipo de enemigo: tierra, aire, agua dulce o agua salada.

   El mapa sigue el diseño de 9 salas creadas: plaza pehuajó, albergue de perros, 
   laguna de sapos, estación de tren, cielo tormenta, barco pirata, mar de delfines, 
   boutique de paris y gran pasarela.

   En "img" de cada sala va solo el nombre del archivo de su fondo:
   las imágenes están en assets/img/imagenes-fondo/ (la ruta la pone
   navegacion.js en RUTA_FONDOS).
   ============================================================= */

// Objeto literal principal
const defaultGameState = {
    /* Personaje princial: Manuelita
       Los valores de vida, fuerza, defensa, bonos, oro y pociones son
       provisionales */
    
    // Propiedad jugador, que a su vez e sun objeto literal
    player: {
        name: 'Manuelita',
        health: 100,        // Salud
        strength: 10,       // Fuerza base
        strengthBonus: 0,   // Bono de fuerza por objeto (el paraguas de viaje)
        defense: 5,         // Defensa base
        defenseBonus: 0,    // Bono de defensa por objeto (la bufanda de lana)
        currentRoom: 1,     // Empieza en la Plaza de Pehuajó
        gold: 15,           // Oro (monedas)
        potions: 0,         // Alfajores ara recuperar salud
        umbrella: false,   // Guardo si tiene el paraguas o no, por defecto no, es booleano
        scarf: false        // Guardo si tiene la bufando o no, por defecto no, es booleano

    },

    // Propiedad mapa, que a su vez es un objeto literal
    map: {
        /* 9 salas: 
             - Zona libre (1 a 5): se puede ir y venir.
             - Tramo lineal (6 a 9): aparece bloqueado hasta conseguir los requerimientos, una vez desbloqueado
             ya no se puede volver a la zona libre, es decir, se gestiona la ida y vuelta dentro del tramo.
           Cada salida guarda el id de la sala vecina, o -1 si no hay.
           Las salas se buscan por su id (con find), no por su posición. */
        
        // Propiedad salas, que es un array de objetos literales de tipo room y cuenta son sus propiedades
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
                description: 'Ladridos por todas partes 🐶. Los pitbulls del albergue tienen hambre... ten cuidado !!! ' + 'quizás se calmen si les das alfajores.',
                monsterProb: 0.5,     // Ponemos siempre 0.5 para todas las salas, ya se gestionará en el futuro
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
                ' y poner rumbo a cumplir su sueño en París debe recolectar: un alfajor, una bufanda y un paraguas' + 'La tempestad es brava y sin esto Manuelita no sobrevivirá a su aventura ⛈️',
                monsterProb: 0,        // 0 mientras no se sube al globo (al subir: 0.5)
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
                description: 'Has caído en un mar de delfines.. 🐬 que suerte !!' + ' Son muy simpáticos y se ofrecen a llevarte hasta París ✨, ' + 'pero unos pulpos enredones lo van a poner tan sencillo 🐙',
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
                monsterProb: 1,        // Siempre está el jefe
                isShop: false,
                name: 'Gran Pasarela',
                description: 'Focos, flashes y un público enorme 📸. Al final de la pasarela..' + 'François te espera 💼',
                north: -1,              // NO hay sala al norte
                south: 8,              // Boutique de París
                east: -1,              // NO hay sala al este
                west: -1,              // NO hay sala al oeste
                img: 'gran-pasarela.png'
            }
        ],

        // Enemigos, en el orden en que aparecen en el viaje. Sus valores de vida, fuerza y defensa son provisionales.
        // Propiedad enemigos, que es un array de objetos literales de tipo enemy que tiene sus propiedades
        enemies: [
            {
                name: 'Pitbull',
                type: 'tierra',
                isBoss: false,
                description: 'Ladra mucho, pero en el fondo solo tiene hambre. ' + 'Vive en el Albergue de Perros y se calma si le das un alfajor.',
                health: 30,
                strength: 9,
                defense: 3,
                img: 'pitbull.png'
            },
            {
                name: 'Sapo saltón',
                type: 'agua-dulce',
                isBoss: false,
                description: 'No para de croar y dar saltos en la Laguna de Pehuajó. ' + 'Está sentado en la orilla encima del paraguas de viaje.',
                health: 35,
                strength: 10,
                defense: 4,
                img: 'sapo.png'
            },
            {
                name: 'Nubarrón gruñón',
                type: 'aire',
                isBoss: false,
                description: 'Una nube negra con muy mal genio que lanza granizo y rayos ' + 'Aparece en el Cielo de Tormenta cuando subes al globo.',
                health: 40,
                strength: 12,
                defense: 5,
                img: 'nubarron.png'
            },
            {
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
                name: 'Pulpo enredón',
                type: 'agua-salada',
                isBoss: false,
                description: 'Con sus ocho brazos lo enreda todo y pretende llevarte a las profundides del océano. Vive en el Mar de los Delfines.',
                health: 50,
                strength: 15,
                defense: 7,
                img: 'pulpo.png'
            },
            {
                name: 'François',
                type: 'tierra',
                isBoss: true,          // El único jefe del juego
                description: 'El agente embaucador, chaqueta amarilla, corbata roja y un contrato con tu firma copiada. ' + 'A golpes no hay manera de acabar con el, hay que desenmascararlo.',
                health: 120,
                strength: 20,
                defense: 99,
                img: 'agente-embaucador.png'
            }
        ]
    }
};
