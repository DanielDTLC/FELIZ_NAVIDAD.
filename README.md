# PECYSNOO'S CHRISTMAS 🎄❤️

Regalo digital navideño hecho con React + Vite.

## Cómo verlo

```bash
npm install          # solo la primera vez
npm run dev          # abre http://localhost:5173
```

Para verlo desde el celular en la misma red Wi-Fi, usa la dirección "Network" que muestra `npm run dev`.

Para publicarlo (por ejemplo en Netlify, Vercel o GitHub Pages):

```bash
npm run build        # genera la carpeta dist/ lista para subir
```

## Qué editar (sin tocar componentes)

| Quiero cambiar… | Archivo |
| --- | --- |
| Contraseña, pista, bienvenida, carta, dedicatoria final, fecha, música | `src/data/config.js` |
| Fotos del álbum, sus textos y categorías | `src/data/photos.js` |
| Recuerdos de la línea del tiempo | `src/data/memories.js` |
| Sorpresas, secretos del pueblito, frases de estrellas, razones del frasco | `src/data/surprises.js` |

> La contraseña es una protección **visual**: cualquiera que lea el código puede verla. No guardes nada secreto de verdad.

## Fotos

- Las originales viven en `img/` y nunca se modifican.
- Al agregar o cambiar fotos, ejecuta `npm run optimize-images`. Crea copias ligeras en `public/img-web/`.
- Si una copia ligera no existe, la página usa la original automáticamente.

## Música

Coloca una pieza instrumental libre de derechos en `public/audio/christmas-music.mp3`.
Mientras no exista, suena una cajita musical con "Noche de paz" (dominio público), generada por el navegador.

## Progreso

El avance (secretos, sorpresas, carta y regalo abiertos) se guarda en el navegador.
Para empezar de cero, borra los datos del sitio en el navegador o ejecuta en la consola:
`localStorage.clear(); sessionStorage.clear(); location.reload()`

## Bloqueo hasta Navidad

Antes del **25 de diciembre de 2026 a las 00:00** (hora del dispositivo de quien la abre), la página solo muestra una cuenta regresiva. Cuando el contador llega a cero, se abre sola y aparece la pantalla de la contraseña.

- Para revisarla tú antes de esa fecha: `https://tu-pagina/?preview=loquito-prueba`. Cambia esa clave en `config.js → unlock.previewKey`.
- Para cambiar la fecha o desactivar el bloqueo: `config.js → unlock`.
- Es un bloqueo visual: alguien con conocimientos podría saltarlo cambiando la hora del dispositivo o leyendo el código.

## Dedicatoria final

Se lee de `dedicatoria.txt` (en la raíz). Cada párrafo separado por una línea en blanco aparece por separado.
Si el texto ya incluye "Feliz Navidad", no se añade la línea final automática.
Guarda el archivo en UTF-8 y vuelve a ejecutar `npm run build` antes de publicar.
