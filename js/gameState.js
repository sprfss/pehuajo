/* =============================================================
   PEHUAJÓ - Estado inicial del juego (DWEC, Tarea Tema 4)

   defaultGameState es un objeto literal con todos los datos de
   una partida nueva:
     - player: los datos de Manuelita (la heroína).
     - map:    las salas (rooms) y los enemigos (enemies).
     - rickastley: vale -1. Lo usamos como "no hay nada": en las
       salidas de una sala, -1 significa que por ahí no hay camino.

   Los nombres de las propiedades son los que pide el enunciado
   (en inglés). En los enemigos se añade además "type" (tipo de
   enemigo: tierra, aire, agua dulce o agua salada).

   El mapa sigue el diseño de 9 salas (mapa-diseno.md, Tema 5 DIW).
   En "img" de cada sala va solo el nombre del archivo de su fondo:
   las imágenes están en assets/img/imagenes-de-fondo/ (la ruta la pone
   mostrar.js en RUTA_SALAS).
   ============================================================= */

const defaultGameState = {
    // Valor especial: "no hay sala" (se usa en north, south, east y west)
    rickastley: -1,

    // ----- La heroína: Manuelita -----
    player: {
        name: 'Manuelita',
        health: 100,        // Vida de 0 a 100
        strength: 10,       // Fuerza base
        strengthBonus: 0,   // +8 al encontrar el paraguas (con «buscar» en la Laguna)
        defense: 5,         // Defensa base
        defenseBonus: 0,    // +9 al encontrar la bufanda de lana (con «buscar» en la Estación)
        currentRoom: 1,     // Empieza en la Plaza de Pehuajó
        gold: 15,           // Monedas al empezar
        potions: 0          // Alfajores: se empieza con 0 (máximo 5, cada uno cura 20)
    },

    // ----- El mapa: salas y enemigos -----
    map: {
        /* 9 salas en una rejilla de 4 x 3, en dos zonas:
             fila 1:  [3 Laguna] ─ [2 Albergue] ─ [1 Plaza]          [9 Gran Pasarela]
                                       │             │                      │
             fila 2:           [4 Estación] ── [5 Cielo de Tormenta]   [8 Boutique]
                                                     ▼ (con requisitos)      │
             fila 3:                           [6 Barco Pirata] ── [7 Mar de los Delfines]

           - Zona libre (1 a 5): se puede ir y venir.
           - Tramo lineal (6 a 9): ida y vuelta dentro del tramo.
           - 5 → 6 es de un solo sentido: 5.south = 6, pero 6.north = -1.
           Cada salida guarda el id de la sala vecina, o -1 si no hay.
           Las salas se buscan por su id (con find), no por su posición. */
        rooms: [
            {
                id: 1,
                monsterProb: 0,        // Sin monstruos
                isShop: true,          // Panadería: alfajores
                name: 'Plaza de Pehuajó',
                description: 'Una plaza redonda con una fuente en el centro. ' +
                    'Huele a pan recién hecho: la panadería vende alfajores.',
                north: -1,
                south: 5,              // Cielo de Tormenta
                east: -1,
                west: 2,               // Albergue de Perros
                img: 'plaza-pehuajo.png'
            },
            {
                id: 2,
                monsterProb: 0.5,
                isShop: false,
                name: 'Albergue de Perros',
                description: 'Ladridos por todas partes. Los pitbulls del albergue tienen hambre... ' +
                    'quizá se calmen si les das un alfajor.',
                north: -1,
                south: 4,              // Estación de tren
                east: 1,               // Plaza de Pehuajó
                west: 3,               // Laguna de Pehuajó
                img: 'albergue.png'
            },
            {
                id: 3,
                monsterProb: 0.6,
                isShop: false,
                name: 'Laguna de Pehuajó',
                description: 'Una laguna tranquila llena de juncos. Los sapos saltones croan ' +
                    'encima de un paraguas de viaje que alguien olvidó en la orilla.',
                north: -1,
                south: -1,
                east: 2,               // Albergue de Perros
                west: -1,
                img: 'laguna.png'
            },
            {
                id: 4,
                monsterProb: 0,        // Sin monstruos
                isShop: true,          // Bufanda de lana y alfajores
                name: 'Estación de tren',
                description: 'Un andén con bancos de madera y un quiosco que vende ' +
                    'bufandas de lana y alfajores para el viaje.',
                north: 2,              // Albergue de Perros
                south: -1,
                east: 5,               // Cielo de Tormenta
                west: -1,
                img: 'estacion.png'
            },
            {
                id: 5,
                monsterProb: 0,        // 0 mientras no se sube al globo (al subir: 0.6)
                isShop: false,
                name: 'Cielo de Tormenta',
                description: 'Tras un arco de piedra, un acantilado sobre el mar embravecido, ' +
                    'con un globo atado a un poste.',
                north: 1,              // Plaza de Pehuajó
                south: 6,              // Barco Pirata (solo con bufanda, paraguas y 1 alfajor)
                east: -1,
                west: 4,               // Estación de tren
                img: 'cielo-tormenta.png'
            },
            {
                id: 6,
                monsterProb: 0.75,
                isShop: false,
                name: 'Barco Pirata',
                description: 'El globo ha caído al mar, junto a un barco pirata. ' +
                    'Las ratas corretean por la cubierta. Desde aquí ya no se puede volver a casa.',
                north: -1,             // Sin vuelta: punto de no retorno
                south: -1,
                east: 7,               // Mar de los Delfines
                west: -1,
                img: 'barco-pirata.png'
            },
            {
                id: 7,
                monsterProb: 0.5,
                isShop: false,
                name: 'Mar de los Delfines',
                description: 'Unos delfines simpáticos se ofrecen a llevarte hasta París, ' +
                    'pero unos pulpos enredones no te dejan pasar.',
                north: 8,              // Boutique de París
                south: -1,
                east: -1,
                west: 6,               // Barco Pirata
                img: 'mar-delfines.png'
            },
            {
                id: 8,
                monsterProb: 0,        // Sin monstruos
                isShop: true,          // Alfajores (y el contrato falso, con buscar)
                name: 'Boutique de París',
                description: 'Vestidos, sombreros y espejos dorados. Aquí te han fichado como modelo... ' +
                    'y entre tantos papeles puede que haya algo escondido.',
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
                description: 'Focos, flashes y un público enorme. Al final de la pasarela, ' +
                    'François te espera con su contrato tramposo.',
                north: -1,
                south: 8,              // Boutique de París
                east: -1,
                west: -1,
                img: 'gran-pasarela.png'
            }
        ],

        /* Enemigos, en el orden en que aparecen en el viaje.
           Para comparar: Manuelita tiene fuerza 10 (+8 con el paraguas)
           y defensa 5 (+9 con la bufanda). François tiene la defensa
           altísima: solo baja cuando se usa el contrato falso.
           (Se escribe "defence" porque así lo pide el enunciado.) */
        enemies: [
            {
                name: 'Pitbull del albergue',
                type: 'tierra',
                isBoss: false,
                description: 'Ladra mucho, pero en el fondo solo tiene hambre. ' +
                    'Vive en el Albergue de Perros y se calma si le das un alfajor.',
                health: 30,
                strength: 9,
                defence: 3,
                img: 'pitbull.png'
            },
            {
                name: 'Sapo saltón',
                type: 'agua dulce',
                isBoss: false,
                description: 'No para de croar y dar saltos en la Laguna de Pehuajó. ' +
                    'Está sentado encima del paraguas de viaje.',
                health: 35,
                strength: 10,
                defence: 4,
                img: 'sapo.png'
            },
            {
                name: 'Nubarrón gruñón',
                type: 'aire',
                isBoss: false,
                description: 'Una nube negra con muy mal genio que lanza granizo. ' +
                    'Aparece en el Cielo de Tormenta cuando subes al globo.',
                health: 40,
                strength: 12,
                defence: 5,
                img: 'nubarron.png'
            },
            {
                name: 'Rata pirata',
                type: 'agua salada',
                isBoss: false,
                description: 'Rata con parche en el ojo que quiere quedarse con tus alfajores. ' +
                    'Vive en el Barco Pirata.',
                health: 45,
                strength: 14,
                defence: 6,
                img: 'rata.png'
            },
            {
                name: 'Pulpo enredón',
                type: 'agua salada',
                isBoss: false,
                description: 'Con sus ocho brazos lo enreda todo. Vive en el Mar de los Delfines.',
                health: 50,
                strength: 15,
                defence: 7,
                img: 'pulpo.png'
            },
            {
                name: 'François',
                type: 'tierra',
                isBoss: true,          // El único jefe del juego
                description: 'El agente embaucador: chaqueta amarilla, corbata roja y un contrato con tu firma copiada. ' +
                    'A golpes no hay manera: hay que desenmascararlo.',
                health: 120,
                strength: 20,
                defence: 99,           // Altísima hasta que se usa el contrato falso
                img: 'agente-embaucador.png'
            }
        ]
    }
};
