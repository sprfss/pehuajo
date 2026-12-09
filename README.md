<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=260&color=0:2b9cf0,55:3fb4ff,100:ffd23a&text=Pehuaj%C3%B3&fontColor=ffd23a&fontSize=90&fontAlignY=38&desc=%F0%9F%90%A2%20Una%20tortuga%20en%20globo%20%F0%9F%8E%88&descSize=24&descAlignY=60&stroke=1a1640&strokeWidth=3&animation=fadeIn" alt="Pehuajó: Vive la histora de Manuelita" width="100%">

### Un juego de rol conversacional para navegador

*Escribe comandos, recorre 6 lugares entre Pehuajó y París<br>y ayuda a **Manuelita** a volver a casa.*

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
**[⌨️ Comandos](#️-comandos)** ·
**[🏆 Cómo se gana](#-cómo-se-gana)** ·
**[🖥️ Pantalla](#️-la-pantalla)** ·
**[📁 Estructura](#-estructura-del-proyecto)**

</div>

<br>

## 🌟 Sobre el proyecto

**Pehuajó** es un juego de rol conversacional del ciclo de **Desarrollo de Aplicaciones Web**. El jugador escribe comandos o pulsa botones, y el juego responde en un chat. Cada sala tiene su imagen de fondo, sus monstruos/enemigos y su descripción.

El proyecto crece a lo largo del curso en dos módulos:

| | Módulo | Qué aporta |
| :-: | ------ | ---------- |
| 🎨 | **DIW** · Diseño de Interfaces Web | La interfaz en HTML y CSS, la guía ilustrada del juego y las imágenes generadas con IA. |
| ⚙️ | **DWEC** · Desarrollo Web en Entorno Cliente | La lógica del juego en JavaScript. |

> [!NOTE]
> El juego se basa en la película *Manuelita* (1999), de Manuel García Ferré. Es un proyecto educativo sin ánimo de lucro.

<br>

## 📖 La historia

Una aventura amable, como un dibujo animado de los 90. Los enemigos son gruñones o tramposos, nunca terroríficos.

| | Capítulo | Qué pasa |
| :-: | -------- | -------- |
| 🎈 | **1 · ¡Se soltó la cuerda!** | Manuelita se sube al globo de la plaza solo para mirar. La cuerda se suelta y una tormenta se la lleva mar adentro. |
| ⛵ | **2 · Piratas y delfines** | El globo cae al mar. Manuelita escapa de un barco pirata y cruza el océano con los delfines hasta París. |
| 🗼 | **3 · Un contrato tramposo** | Se hace modelo famosa, pero su agente es un estafador. En la Boutique encuentra el contrato falso con su firma copiada. |
| ✈️ | **4 · ¡Vuelta a casa!** | Desenmascara al agente en la Gran Pasarela. Sus amigos la rescatan y vuelven en avioneta a Pehuajó. |

<br>

## 🎭 Personajes

| | Personaje | Papel | Descripción |
| :-: | --------- | :---: | ----------- |
| 🐢 | **Manuelita** | ![Protagonista](https://img.shields.io/badge/protagonista-ffd23a?style=flat-square) | Tortuga tranquila de Pehuajó, con sombrero rosa. La controlas tú. |
| 🧢 | **Bartolito, Larguirucho y Dopi** | ![Amigos](https://img.shields.io/badge/amigos-4fc23f?style=flat-square) | Llegan al final para rescatarla. |
| 🐬 | **Los delfines** | ![Aliados](https://img.shields.io/badge/aliados-3fb4ff?style=flat-square) | La llevan desde el mar hasta París. |
| 🎩 | **François** | ![Jefe final](https://img.shields.io/badge/jefe_final-ef3b4a?style=flat-square) | El agente embaucador: chaqueta amarilla, corbata roja y un contrato tramposo. |

<br>

## 🗺️ El mapa

Seis lugares en forma de **U**. Empiezas abajo a la izquierda, cruzas el mar hacia el este y vuelves hacia el oeste por París. Al final, la avioneta cierra la U.

<div align="center">
<table>
  <tr>
    <td align="center">👑<br><b>6 · Gran Pasarela</b><br><img src="https://img.shields.io/badge/jefe-ef3b4a?style=flat-square" alt="Jefe"></td>
    <td align="center">⬅️</td>
    <td align="center">🛍️<br><b>5 · Boutique de París</b><br><img src="https://img.shields.io/badge/tienda-ff6fb0?style=flat-square" alt="Tienda"></td>
    <td align="center">⬅️</td>
    <td align="center">🐬<br><b>4 · Mar de los Delfines</b><br><img src="https://img.shields.io/badge/combate-4fc23f?style=flat-square" alt="Combate"></td>
  </tr>
  <tr>
    <td align="center">✈️ ⬇️<br><sub>avioneta<br>(solo al final)</sub></td>
    <td></td>
    <td align="center">🌊</td>
    <td></td>
    <td align="center">⬆️</td>
  </tr>
  <tr>
    <td align="center">🎈<br><b>1 · Plaza de Pehuajó</b><br><img src="https://img.shields.io/badge/inicio_y_tienda-ff6fb0?style=flat-square" alt="Inicio y tienda"></td>
    <td align="center">➡️</td>
    <td align="center">⛈️<br><b>2 · Cielo de Tormenta</b><br><img src="https://img.shields.io/badge/combate-4fc23f?style=flat-square" alt="Combate"></td>
    <td align="center">➡️</td>
    <td align="center">🏴‍☠️<br><b>3 · Barco Pirata</b><br><img src="https://img.shields.io/badge/combate-4fc23f?style=flat-square" alt="Combate"></td>
  </tr>
</table>
</div>

<br>

| id | Sala | Tipo | Qué hay |
| :-: | ---- | :--: | ------- |
| 1 | **Plaza de Pehuajó** | 🛍️ Tienda | Inicio y almacén. Aquí está el globo. |
| 2 | **Cielo de Tormenta** | ⚔️ Combate | Nubarrones gruñones que lanzan granizo. |
| 3 | **Barco Pirata** | ⚔️ Combate | Ratas piratas. |
| 4 | **Mar de los Delfines** | ⚔️ Combate | Pulpos enredones. |
| 5 | **Boutique de París** | 🛍️ Tienda | Tienda… y algo escondido. |
| 6 | **Gran Pasarela** | 👑 Jefe | El agente embaucador te espera. |

<br>

## 📋 La ficha

La fuerza y la defensa suman su valor base más el objeto que lleva equipado Manuelita.

| | Dato | Valor | Notas |
| :-: | ---- | :---: | ----- |
| ❤️ | **Vida** | `0 – 100` | Si llega a 0, se acaba la partida. |
| 💪 | **Fuerza** | `10 + 8` | Bonus del paraguas de viaje ☂️ |
| 🛡️ | **Defensa** | `5 + 9` | Bonus de la bufanda de lana 🧣 |
| 🪙 | **Monedas** | — | Hacen de oro. Se encuentran con `buscar` y se gastan en las tiendas. |
| 🍪 | **Alfajores** | máx. `5` | Hacen de poción: cada uno cura **20** de vida. |

> [!IMPORTANT]
> **📜 Objeto clave: el contrato falso.** Está escondido en la Boutique de París. Sin él, es imposible vencer al jefe final.

<br>

## ⌨️ Comandos

Se escriben en el campo de texto o se lanzan con su botón.

| Comando | Qué hace |
| ------- | -------- |
| <kbd>norte</kbd> <kbd>sur</kbd> <kbd>este</kbd> <kbd>oeste</kbd> | 🧭 Viajar a la sala de al lado. |
| <kbd>buscar</kbd> | 🔍 Encontrar monedas y secretos escondidos. |
| <kbd>alfajor</kbd> <kbd>pocion</kbd> | 🍪 Comerte un alfajor y recuperar 20 de vida. |
| <kbd>comprar</kbd> | 🛍️ Comprar en el almacén de Pehuajó o en la Boutique de París. |
| <kbd>usar contrato</kbd> | 📜 Enseñar el contrato falso al agente en la Gran Pasarela. |
| <kbd>volver</kbd> | ✈️ Volver a casa al final. |
| <kbd>ayuda</kbd> | ❓ Ver la lista de comandos. |

> [!WARNING]
> Si intentas ir hacia donde no hay camino, el juego te avisa: **«¡Por ahí no se puede ir!»**

<br>

## 🏆 Cómo se gana

El agente embaucador tiene la defensa altísima: a golpes no hay manera.

```mermaid
flowchart LR
    A("🗼 Llega a París"):::paso --> B("🔍 Busca"):::paso --> C("📜 Desenmascara"):::paso --> D("⚔️ Vence"):::paso --> E("✈️ ¡A casa!"):::final

    classDef paso fill:#7a5cff,stroke:#1a1640,stroke-width:3px,color:#ffffff
    classDef final fill:#ffd23a,stroke:#1a1640,stroke-width:3px,color:#1a1640
```

1. **🗼 Llega a París:** cruza el cielo, el barco y el mar hasta la Boutique.
2. **🔍 Busca:** usa `buscar` en la Boutique y consigue el contrato falso.
3. **📜 Desenmascara:** en la Gran Pasarela, enseña el contrato delante del público.
4. **⚔️ Vence:** su defensa baja y por fin puedes derrotarlo.
5. **✈️ ¡A casa!:** tus amigos te rescatan. Escribe `volver` y viaja en avioneta.

> [!TIP]
> Si llegas a la pasarela sin el contrato, el juego te dará una pista: *«Algo no cuadra en ese contrato… ¿habrá alguna copia en la Boutique?»*

<br>

## 🖥️ La pantalla

`index.html` es una plantilla única para todas las salas, montada con **CSS Grid** de 2 columnas. En pantallas de 900 px o menos, las zonas se colocan una debajo de otra.

```
┌───────────────────────────────────────────────────────┐
│  1. Cabecera · título, barra del viaje y menú         │
├─────────────────────────────────┬─────────────────────┤
│                                 │  4. Ficha           │
│  2. Escena                      │                     │
│     fondo, globo y monstruos    ├─────────────────────┤
│                                 │  5. Mapa            │
├─────────────────────────────────┤                     │
│  3. Mensajes y comandos         ├─────────────────────┤
│                                 │  6. Botones         │
└─────────────────────────────────┴─────────────────────┘
```

<details>
<summary><b>🔎 Ver las clases de cada zona</b></summary>
<br>

| Zona | Clase | Contenido |
| ---- | ----- | --------- |
| 1. Cabecera | `.cabecera` | `.logo`, `.ruta-viaje` y `details.menu-partida`. |
| 2. Escena | `.columna-izquierda-arriba` | `.escena-juego`: fondo de la sala, Manuelita, monstruos y `h2.nombre-sala`. |
| 3. Mensajes | `.columna-izquierda-abajo` | `.texto-juego` con scroll y `form.entrada-comando`. |
| 4. Ficha | `.panel-personaje` | Retrato, `.barra-vida` y `.stats`. |
| 5. Mapa | `details.mapa-viaje` | `.tablero` de 3×2 con las salas (`actual`, `tienda`, `sin-descubrir`). |
| 6. Botones | `.caja-botones` | Moverse (brújula) y Acciones. |

</details>

<br>

## 📁 Estructura del proyecto

```
pehuajo/
├── 📄 README.md             este archivo
├── 🎮 index.html            interfaz del juego
├── 📖 pehuajo-guia.html     guía ilustrada (autónoma: CSS e imágenes incrustados)
├── 🎨 css/
│   └── styles.css           estilos del juego
├── ⚙️ js/                   lógica del juego (DWEC)
└── 🖼️ assets/
    └── img/
        ├── salas/           fondos de las salas (1600×900, JPEG)
        ├── enemigos/        monstruos y jefe (PNG transparente)
        └── personajes/      Manuelita en su globo y retratos
```

<br>

## 🚀 Cómo abrirlo

No necesita instalación ni servidor.

```bash
git clone <url-del-repositorio>
cd pehuajo
```

Después abre **`index.html`** 🎮 o **`pehuajo-guia.html`** 📖 en el navegador.

<br>

## 🎨 Estética

| | Juego | Guía |
| - | ----- | ---- |
| **Estilo** | Retro pixel, bordes gruesos, cartel de madera y mapa de pergamino | Libro de cuentos ilustrado, tarjetas redondeadas y sombras suaves |
| **Fuentes** | Silkscreen · Pixelify Sans | Fredoka · Nunito |
| **Animaciones** | — | Globo flotando, nubes y olas (respetan `prefers-reduced-motion`) |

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
- [ ] 🖼️ Imágenes de las salas, enemigos y personajes
- [ ] ⚙️ Lógica del juego en JavaScript (DWEC)
  - [ ] Cambiar el fondo, los monstruos y el nombre de la sala
  - [ ] Añadir mensajes a `.texto-juego`
  - [ ] Actualizar la vida, el avance del viaje y los valores de `.stats`
  - [ ] Mostrar a François (`#agente-img`) en la Gran Pasarela
  - [ ] Cambiar el estado de las salas del mapa
  - [ ] Dar función a los botones y al formulario `.entrada-comando`
- [ ] 🔧 Actualizar el esquema de «La pantalla» en la guía (los botones ya están en la columna derecha)

<br>

<div align="center">

🎈 **¡Buen viaje, Manuelita!** 🐢

<sub>Pehuajó · Proyecto de DAW (DIW y DWEC)</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&height=120&section=footer&color=0:ffd23a,45:3fb4ff,100:2b9cf0" alt="" width="100%">

</div>
