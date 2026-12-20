<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=260&color=0:2b9cf0,55:3fb4ff,100:ffd23a&text=Pehuaj%C3%B3&fontColor=ffd23a&fontSize=90&fontAlignY=38&desc=%F0%9F%90%A2%20Vive%20la%20historia%20de%20Manuelita%20%F0%9F%8E%88&descSize=24&descAlignY=60&stroke=1a1640&strokeWidth=3&animation=fadeIn" alt="Pehuajó: Vive la historia de Manuelita" width="100%">

### Un juego de rol conversacional para navegador

*Escribe comandos, recorre 9 lugares entre Pehuajó y París<br>y ayuda a **Manuelita** a cumplir su sueño.*

<br>

![HTML5](https://img.shields.io/badge/HTML5-ef3b4a?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-3fb4ff?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ffd23a?style=for-the-badge&logo=javascript&logoColor=1a1640)
![Sin librerías](https://img.shields.io/badge/sin_librer%C3%ADas-4fc23f?style=for-the-badge)

![Ciclo](https://img.shields.io/badge/ciclo-DAW-7a5cff?style=flat-square)
![DIW](https://img.shields.io/badge/DIW-interfaz-ff6fb0?style=flat-square)
![DWEC](https://img.shields.io/badge/DWEC-l%C3%B3gica-ff8c1a?style=flat-square)
![Estado](https://img.shields.io/badge/estado-en_desarrollo-262264?style=flat-square)

**[📖 Historia](#-la-historia)** ·
**[🎭 Personajes](#-personajes)** ·
**[🗺️ Mapa](#️-el-mapa)** ·
**[📋 Ficha](#-la-ficha)** ·
**[⌨️ Acciones](#️-acciones-y-comandos)** ·
**[🏆 Cómo se gana](#-cómo-se-gana)** ·
**[🖥️ Pantalla](#️-la-pantalla)** ·
**[📁 Estructura](#-estructura-del-proyecto)**

</div>

<br>

## 🌟 Sobre el proyecto

**Pehuajó** es un juego de rol conversacional del ciclo de **Desarrollo de Aplicaciones Web**. El jugador escribe comandos o pulsa botones, y el juego responde en un chat. Cada sala tiene su imagen de fondo, sus enemigos y su descripción.

El proyecto crece a lo largo del curso en dos módulos:

| | Módulo | Qué aporta |
| :-: | ------ | ---------- |
| 🎨 | **DIW** · Diseño de Interfaces Web | La interfaz en HTML y CSS, el mapa holográfico, la guía ilustrada del juego y las imágenes generadas con IA. |
| ⚙️ | **DWEC** · Desarrollo Web en Entorno Cliente | Los datos y la lógica del juego en JavaScript. |

> [!NOTE]
> El juego se basa en la película *Manuelita* (1999), de Manuel García Ferré. Es un proyecto educativo sin ánimo de lucro.

<br>

## 📖 La historia

Una aventura amable, como un dibujo animado de los 90. Los enemigos son gruñones o tramposos, nunca terroríficos.

| | Capítulo | Qué pasa |
| :-: | -------- | -------- |
| 🐢 | **1 · Preparar el viaje** | Manuelita sueña con viajar a París. Por Pehuajó reúne lo que necesita: un alfajor, la bufanda de lana de la estación y el paraguas olvidado en la laguna. |
| 🎈 | **2 · ¡Al globo!** | En el Cielo de Tormenta se sube al globo, pero la tempestad lo tira al mar, junto a un barco pirata. |
| 🐬 | **3 · Piratas y delfines** | Escapa de las ratas piratas y cruza el mar con los delfines hasta París. |
| 🗼 | **4 · Un contrato tramposo** | En la Boutique la fichan como modelo, pero su agente, François, es un estafador. Allí encuentra el contrato falso con su firma copiada. |
| ✈️ | **5 · ¡Vuelta a casa!** | Desenmascara a François en la Gran Pasarela y vuelve en avioneta a Pehuajó, donde la espera Bartolito. |

<br>

## 🎭 Personajes

| | Personaje | Papel | Descripción |
| :-: | --------- | :---: | ----------- |
| 🐢 | **Manuelita** | ![Protagonista](https://img.shields.io/badge/protagonista-ffd23a?style=flat-square) | Tortuga de Pehuajó, coqueta, audaz y enamoradiza, con sombrero rosa. La controlas tú. |
| 🧢 | **Larguirucho** | ![Amigo](https://img.shields.io/badge/amigo-4fc23f?style=flat-square) | Le grita desde el acantilado cuando se sube al globo. |
| 💌 | **Bartolito** | ![Amigo](https://img.shields.io/badge/amigo-4fc23f?style=flat-square) | La espera en la Plaza a la vuelta. |
| 🐬 | **Los delfines** | ![Aliados](https://img.shields.io/badge/aliados-3fb4ff?style=flat-square) | La llevan desde el mar hasta París. |
| 🎩 | **François** | ![Jefe final](https://img.shields.io/badge/jefe_final-ef3b4a?style=flat-square) | El agente embaucador: chaqueta amarilla, corbata roja, descarado y teatral. |

**Enemigos:** 🐶 pitbulls del albergue · 🐸 sapos saltones · ⛈️ nubarrones gruñones · 🐀 ratas piratas · 🐙 pulpos enredones.

<br>

## 🗺️ El mapa

Nueve lugares en dos zonas. En la **zona libre** (1 a 5) se puede ir y venir para preparar el viaje. Al subir al globo se pasa al **tramo lineal** (6 a 9), del que ya no se vuelve a Pehuajó hasta el final.

```
[3 Laguna] ─ [2 Albergue] ─ [1 Plaza de Pehuajó]        [9 Gran Pasarela]
                  │                  │                          │
           [4 Estación] ──── [5 Cielo de Tormenta]       [8 Boutique de París]
                                     ▼ 🎈 (sin vuelta)          │
                              [6 Barco Pirata] ──── [7 Mar de los Delfines]
```

| id | Sala | Zona | Qué hay |
| :-: | ---- | :--: | ------- |
| 1 | **Plaza de Pehuajó** | 🛍️ Libre | Inicio. Panadería: vende alfajores. |
| 2 | **Albergue de Perros** | ⚔️ Libre | Pitbulls hambrientos: se calman si les das un alfajor. |
| 3 | **Laguna de Pehuajó** | ⚔️ Libre | Sapos saltones… y un paraguas olvidado en la orilla. |
| 4 | **Estación de tren** | 🛍️ Libre | Quiosco: bufandas de lana y alfajores. |
| 5 | **Cielo de Tormenta** | 🎈 Libre | El globo. Para subir hacen falta bufanda, paraguas y un alfajor. |
| 6 | **Barco Pirata** | ⚔️ Lineal | Ratas piratas. Punto de no retorno. |
| 7 | **Mar de los Delfines** | ⚔️ Lineal | Pulpos enredones y delfines amigos. |
| 8 | **Boutique de París** | 🛍️ Lineal | Vende alfajores… y esconde el contrato falso. |
| 9 | **Gran Pasarela** | 👑 Lineal | François te espera. |

<br>

## 📋 La ficha

Los valores son provisionales: se ajustarán en las próximas entregas.

| | Dato | Notas |
| :-: | ---- | ----- |
| ❤️ | **Vida** | Si llega a 0, se acaba la partida. |
| 💪 | **Fuerza** | Valor base más el bono del paraguas de viaje ☂️ |
| 🛡️ | **Defensa** | Valor base más el bono de la bufanda de lana 🧣 |
| 🪙 | **Monedas** | Se ganan al vencer a los enemigos y se gastan en las tiendas. |
| 🍪 | **Alfajores** | Hacen de poción: recuperan vida. También sirven para calmar a los perros. |

> [!IMPORTANT]
> **📜 Objeto clave: el contrato falso.** Está escondido en la Boutique de París. Sin él no se puede desenmascarar a François.

<br>

## ⌨️ Acciones y comandos

Se escriben en el campo de texto o se lanzan con su botón.

| Comando | Qué hace |
| ------- | -------- |
| <kbd>norte</kbd> <kbd>sur</kbd> <kbd>este</kbd> <kbd>oeste</kbd> | 🧭 Viajar a la sala de al lado. |
| <kbd>buscar</kbd> | 🔍 Encontrar objetos: el paraguas en la Laguna y el contrato en la Boutique. |
| <kbd>comprar</kbd> | 🛍️ Comprar alfajores en las tiendas, y la bufanda de lana en la Estación. |
| <kbd>alimentar</kbd> | 🐶 Dar un alfajor a los perros del Albergue para que se calmen. |
| <kbd>desenmascarar</kbd> | 📜 Enseñar el contrato falso a François (solo en la Gran Pasarela). |
| <kbd>volver</kbd> | ✈️ Volver a casa al final. |
| <kbd>ayuda</kbd> | ❓ Ver la lista de comandos. |

> [!WARNING]
> Si intentas ir hacia donde no hay camino, el juego te avisa: **«¡Por ahí no se puede ir!»**

<br>

## 🏆 Cómo se gana

```mermaid
flowchart LR
    A("🎒 Reúne los objetos"):::paso --> B("🎈 Sube al globo"):::paso --> C("🗼 Llega a París"):::paso --> D("📜 Encuentra el contrato"):::paso --> E("🎭 Desenmascara"):::paso --> F("✈️ ¡A casa!"):::final

    classDef paso fill:#7a5cff,stroke:#1a1640,stroke-width:3px,color:#ffffff
    classDef final fill:#ffd23a,stroke:#1a1640,stroke-width:3px,color:#1a1640
```

1. **🎒 Reúne los objetos:** compra un alfajor y la bufanda, y busca el paraguas en la Laguna.
2. **🎈 Sube al globo:** en el Cielo de Tormenta, ve hacia el sur. Sin los tres objetos, el globo no despega.
3. **🗼 Llega a París:** cruza el barco pirata y el mar de los delfines hasta la Boutique.
4. **📜 Encuentra el contrato:** usa `buscar` en la Boutique.
5. **🎭 Desenmascara:** en la Gran Pasarela, enseña el contrato. François pierde su defensa y por fin puedes vencerlo.
6. **✈️ ¡A casa!:** escribe `volver` y viaja en avioneta a Pehuajó.

> [!TIP]
> Si pulsas **Desenmascarar** sin el contrato, el juego te avisa: *«Primero tienes que encontrar el contrato».*

<br>

## 🖥️ La pantalla

`index.html` es una plantilla única para todas las salas, montada con **CSS Grid** de 2 columnas. En pantallas de 900 px o menos, las zonas se colocan una debajo de otra.

```
┌───────────────────────────────────────────────────────┐
│  1. Cabecera · título, barra del viaje y menú         │
├─────────────────────────────────┬─────────────────────┤
│                                 │  4. Ficha           │
│  2. Escena                      ├─────────────────────┤
│     fondo, Manuelita y enemigos │  5. Mapa            │
│                                 ├──────────┬──────────┤
├─────────────────────────────────┤ 6. Puntos│ 7. Accio-│
│  3. Mensajes y comandos         │ cardinal.│    nes   │
└─────────────────────────────────┴──────────┴──────────┘
```

<details>
<summary><b>🔎 Ver las clases de cada zona</b></summary>
<br>

| Zona | Clase | Contenido |
| ---- | ----- | --------- |
| 1. Cabecera | `.cabecera` | `.logo`, `.ruta-viaje` (el globo avanza hacia París) y `details.menu-partida` (con los Ajustes). |
| 2. Escena | `.columna-izquierda-arriba` | `.escena-juego`: fondo de la sala, Manuelita, enemigo, jefe y el cartel de madera `h2.nombre-sala`. Una barra divisoria permite cambiar su alto. |
| 3. Mensajes | `.columna-izquierda-abajo` | `.texto-juego` con scroll y `form.entrada-comando`. |
| 4. Ficha | `.panel-personaje` | Retrato, `.barra-vida` y `.stats`. |
| 5. Mapa | `details.mapa-viaje` | Al abrirlo, el mapa de 9 salas flota sobre la escena como un holograma. Las salas por descubrir salen en silueta y la actual, con un halo de color. |
| 6 y 7. Botones | `.caja-botones` | Puntos cardinales (brújula) y Acciones. |

</details>

<br>

## 📁 Estructura del proyecto

```
pehuajo/
├── 📄 README.md               este archivo
├── 🎮 index.html              interfaz del juego
├── 🧪 mostrar.html            página de la Tarea 4 de DWEC (muestra los datos del juego)
├── 📖 pehuajo-guia.html       guía ilustrada (autónoma: CSS e imágenes incrustados)
├── 🎨 css/
│   └── styles.css             estilos del juego
├── ⚙️ js/
│   ├── gameState.js           datos de la partida: Manuelita, las salas y los enemigos
│   └── divisor-pantalla.js    barra para cambiar el alto de la escena
└── 🖼️ assets/
    └── img/
        ├── fondo/             fondos de las 9 salas (PNG, 1536×1024)
        ├── enemigos/          enemigos y jefe (PNG transparente)
        ├── manuelita/         Manuelita en la escena y su retrato (PNG transparente)
        └── mapa/              mapa holográfico y siluetas de las salas (WebP)
```

<br>

## 🚀 Cómo abrirlo

No necesita instalación ni servidor.

```bash
git clone https://github.com/sprfss/pehuajo.git
cd pehuajo
```

Después abre **`index.html`** 🎮, **`mostrar.html`** 🧪 o **`pehuajo-guia.html`** 📖 en el navegador.

<br>

## 🎨 Estética

| | Juego | Guía |
| - | ----- | ---- |
| **Estilo** | Retro pixel, bordes gruesos, cartel de madera y mapa holográfico | Libro de cuentos ilustrado, tarjetas redondeadas y sombras suaves |
| **Fuentes** | Silkscreen · Pixelify Sans | Fredoka · Nunito |
| **Animaciones** | Cartel y globo que se balancean, mapa holograma (respetan `prefers-reduced-motion` y se pueden desactivar en Ajustes) | Globo flotando, nubes y olas (respetan `prefers-reduced-motion`) |

**Paleta común** (variables CSS en `:root`):

![tinta](https://img.shields.io/badge/--tinta-%231a1640-1a1640?style=for-the-badge)
![noche](https://img.shields.io/badge/--noche-%23262264-262264?style=for-the-badge)
![crema](https://img.shields.io/badge/--crema-%23fff6df-fff6df?style=for-the-badge)
![cielo](https://img.shields.io/badge/--cielo-%233fb4ff-3fb4ff?style=for-the-badge)
![cielo-claro](https://img.shields.io/badge/--cielo--claro-%23bfe6ff-bfe6ff?style=for-the-badge)
![verde](https://img.shields.io/badge/--verde-%234fc23f-4fc23f?style=for-the-badge)
![rojo](https://img.shields.io/badge/--rojo-%23ef3b4a-ef3b4a?style=for-the-badge)
![amarillo](https://img.shields.io/badge/--amarillo-%23ffd23a-ffd23a?style=for-the-badge)
![naranja](https://img.shields.io/badge/--naranja-%23ff8c1a-ff8c1a?style=for-the-badge)
![rosa](https://img.shields.io/badge/--rosa-%23ff6fb0-ff6fb0?style=for-the-badge)
![lila](https://img.shields.io/badge/--lila-%237a5cff-7a5cff?style=for-the-badge)
![madera](https://img.shields.io/badge/--madera-%23e3a464-e3a464?style=for-the-badge)
![madera-oscura](https://img.shields.io/badge/--madera--oscura-%236b3a1a-6b3a1a?style=for-the-badge)

<br>

## 🛣️ Estado y próximos pasos

- [x] 🎨 Interfaz en HTML y CSS (Tema 4, DIW)
- [x] 📖 Guía ilustrada del juego
- [x] 🗺️ Mapa de 9 salas holográfico (Tema 5, DIW)
- [x] 🖼️ Imágenes de las salas, de los enemigos y de Manuelita
- [x] 🧩 Estructura de datos `defaultGameState` y página `mostrar.html` (Tema 4, DWEC)
- [ ] ⚙️ Lógica del juego en JavaScript (DWEC)
  - [ ] Moverse entre salas: cambiar el fondo, el cartel y la descripción
  - [ ] Añadir mensajes a `.texto-juego`
  - [ ] Combates, monedas y objetos
  - [ ] Actualizar la vida y los valores de `.stats`
  - [ ] Hacer avanzar el globo de la barra del viaje según los enemigos superados
  - [ ] Cambiar el estado de las salas del mapa (sala actual y salas descubiertas)
  - [ ] Mostrar a François (`#francois-img`) en la Gran Pasarela
  - [ ] Dar función a los botones y al formulario `.entrada-comando`
- [ ] 🖼️ Imágenes que faltan: Larguirucho, Bartolito, delfines, avioneta y objetos

<br>

<div align="center">

🎈 **¡Buen viaje, Manuelita!** 🐢

<sub>Pehuajó · Proyecto de DAW (DIW y DWEC)</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&height=120&section=footer&color=0:ffd23a,45:3fb4ff,100:2b9cf0" alt="" width="100%">

</div>