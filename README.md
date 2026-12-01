# 🎃 Kaska vs Joselito · Juegos de Halloween

Juegos para el móvil con **Kaska** (el bueno, disfrazado de Jack Skellington) y **Joselito** (el malo, disfrazado de araña).

**▶ Jugar:** https://caorjavier.github.io/kaska-vs-joselito/

## 🦴 Kaska contraataca

Joselito cuelga de su telaraña y ataca. Kaska tiene que esquivar y **lanzarle huesos** hasta vaciar su barra de vida. Cada nivel vuelve más fuerte.

**Controles**
- 👆 **Arrastra el dedo**: mueve a Kaska.
- 🦴 **Botón del hueso (abajo a la izquierda)**: lanza un hueso hacia arriba (gastas 1). Si lo mantienes, dispara seguido. También vale tocar la pantalla.
- 💨 **Desliza rápido**: dash. Durante un momento no te hace daño nada.
- 📣 **Botón GUAU (abajo a la izquierda, junto al de disparar)**: súper ladrido. Se carga cogiendo caramelos y dando golpes. Borra todos los ataques de la pantalla, aturde a Joselito y le quita vida.
- En ordenador: ratón para moverte, clic para lanzar, Shift para el dash, B para el ladrido.

**Cómo funciona**
- 🍬 Cada caramelo da +1 hueso (el dorado, +3). Cada vez que le das a Joselito, se le caen caramelos.
- 🕷️ Las arañas quitan una vida. Puedes destruirlas con huesos.
- Al bajar a la mitad de vida, Joselito **se enfada** y ataca más rápido.
- Al derrotarlo suelta una piñata de caramelos, recuperas una vida y empieza el siguiente nivel.

**Ataques nuevos por nivel**
| Nivel | Ataque |
|---|---|
| 2 | 🕸️ Telarañas: si te pillan, vas lento |
| 3 | 🕷️ Lluvia de arañas en abanico |
| 4 | 💣 Caramelos bomba: ¡no los cojas! Dispárales |
| 5 | ⚠️ Embestida: Joselito baja en picado donde estás (sale un aviso rojo) |
| 6 | 👑 **Jefe final**: Joselito, Rey de las Arañas (más grande, con corona y todos los ataques) |

**La historia**
- 🎬 **Intro**: la primera vez que juegas, una cinemática cuenta cómo Joselito le roba a Kaska su cubo de caramelos. Se puede volver a ver desde el menú ("Ver la historia") y se puede saltar.
- Antes de cada partida: "NIVEL 1 · ¿Listo? ¡A luchar!".
- Al derrotar a Joselito: **K.O.** con cámara lenta, zoom y piñata de caramelos.
- Si pierdes: escena de "¡Kaska ha caído!" y la puntuación va subiendo en la pantalla final.
- Al vencer al jefe final: **final con créditos** (+500 💰 la primera vez). Después puedes seguir en **modo infinito**.

## 🔊 Sonido y música

Todo está hecho con sonido sintetizado (sin archivos de audio):
- Ladridos de Kaska (agudo, de chihuahua) y de Joselito (más rasposo), gruñidos, gemidos, aullidos, jadeos, risa malvada ladrada y "ñam ñam" al comer caramelos.
- Efectos: silbidos al lanzar, golpes, explosiones, telarañas, latido del corazón con la última vida, fanfarrias...
- Música de fondo distinta para el menú, el combate, Joselito enfadado, el jefe final y Aplasta.
- En el menú hay botones para quitar la música 🎵 o el sonido 🔊 por separado.

## 🔨 Aplasta a Joselito

Joselito asoma de las calabazas. Tócalo rápido para aplastarlo, pero **no toques a Kaska**. Tienes 30 segundos.

- Joselito: +10 · Joselito furioso: +30 · Kaska: −30 · Caramelo dorado: +3 segundos
- Cada 5 Joselitos seguidos sube el combo (hasta x5).

## 💰 Tienda, misiones y disfraces

- En cada partida ganas **monedas** (más cuanto más lejos llegas).
- **Misiones**: siempre hay 3 activas (por ejemplo "Derrota a Joselito 3 veces"). Al cumplir una ganas monedas y sale otra más difícil.
- **Mejoras**: vidas extra, huesos más fuertes, mochila más grande, imán de caramelos, escudo más largo, dash más rápido, súper ladrido más rápido y más tiempo en Aplasta.
- **Disfraces** para Kaska: Jack Skellington, Bruja, Vampiro, Cabeza de calabaza y Rey de Halloween.

Todo se guarda en el propio móvil: monedas, mejoras, récords y top 10 de cada juego.

Consejo: en el móvil, usa "Añadir a pantalla de inicio" para tenerlo como una app a pantalla completa.

## Archivos

- `index.html`, `style.css`: pantallas y estilos.
- `game.js`: los dos juegos y las cinemáticas.
- `audio.js`: sonidos de perro, efectos y música (todo sintetizado).
- `progress.js`: monedas, mejoras, disfraces y misiones.
- `img/`: caras recortadas de las fotos, iconos de la app e imagen para compartir.

## Idiomas

El juego está en español, català y English (`i18n.js`). Se elige solo según el idioma del móvil y se cambia con el botón ES/CA/EN del menú. Para añadir otro idioma, agrégalo a `LANGS` y una columna a cada fila de `ROWS` en `i18n.js`.
