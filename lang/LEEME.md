# Cómo traducir el juego a otro idioma

Cada idioma es un archivo de esta carpeta (`ca.js`, `en.js`, `fr.js`…). El español es el idioma base: sus textos son las **claves** (a la izquierda de cada línea). Solo hay que traducir el **valor** (a la derecha).

## Añadir un idioma nuevo (3 pasos)

1. Copia `_plantilla.js` con el código del idioma, por ejemplo `nl.js`, y dentro cambia `.xx = {` por `.nl = {`.
2. Rellena los valores vacíos `""` con la traducción.
3. Regístralo:
   - En `i18n.js`, añade una línea a la lista `LANGS`: `{ code: 'nl', label: 'NL', name: 'Nederlands', locale: 'nl-NL' }`.
   - En `index.html`, añade `<script src="lang/nl.js"></script>` junto a los demás archivos de idioma, antes de `i18n.js`.

Ya aparece en el selector del menú. El idioma del móvil se detecta solo.

## Reglas

- **No toques las claves** (el texto en español de la izquierda).
- Conserva los marcadores entre llaves: `{n}`, `{v}`, `{m}`, `{name}`, `{text}`, `{reward}`, `{score}`, `{rank}`, `{level}`. Se sustituyen por números o nombres; puedes cambiar su posición en la frase.
- Conserva las etiquetas `<b>…</b>` y los emojis.
- Los nombres **Kaska** y **Joselito** no se traducen.
- Los carteles en MAYÚSCULAS se quedan en mayúsculas. Los textos de botones deben ser cortos, porque se ven en móvil.
- Las comillas de las frases de "compartir" deben coincidir con los nombres de los modos de juego (`🦴 Kaska contraataca` y `🔨 Aplasta a Joselito`).
- Si falta una traducción, el juego usa la inglesa y, si tampoco está, la española; nunca se rompe.

## Cambiar o corregir un texto

Busca la frase en español dentro del archivo del idioma y cambia el valor. Si añades un texto nuevo al juego, escríbelo en español dentro de `game.js`, `progress.js` o `index.html` y añade su clave en cada archivo de idioma.
