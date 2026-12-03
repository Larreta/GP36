# Geometría, con sentido · Guía 36

Web independiente en HTML, CSS y JavaScript basada en GP36.pdf. No modifica ni incorpora las secciones anteriores de álgebra.

## Abrir en tu computadora

1. Extrae por completo el ZIP principal en una carpeta nueva.
2. Abre `index.html` con Chrome, Edge o Firefox. Conserva todos los archivos juntos.
3. No hace falta instalar programas, iniciar sesión ni tener internet.
4. En Windows puede aparecer como `index` de tipo «Chrome HTML Document»: es el mismo archivo.

## Lo que incluye

- Los 16 ejercicios didácticos de la guía, organizados por tema.
- 75 pasos explicados, conceptos desde cero, justificaciones y comprobaciones.
- Figuras SVG precisas con construcciones que aparecen al avanzar.
- Laboratorio a la derecha en pantallas de escritorio y debajo en móvil.
- Anterior, Siguiente paso, Reiniciar, reproducción opcional, pausa, velocidad y selector de paso.
- Lectura de toda la solución y variaciones de exploración cuando son útiles.
- Temas Verde, Azul y Coral. Verde utiliza una paleta verde real.
- LaTeX con las 20 fuentes matemáticas incorporadas; no depende de una CDN.
- PDF completo y un PDF para cada ejercicio, descargables desde la web.
- Progreso guardado en este navegador, búsqueda, controles de teclado y ayuda.

## Importante sobre los ejercicios

En el ejercicio 6, el valor 192 u² requiere que los rombos sean congruentes y estén dispuestos simétricamente. El texto no afirma expresamente la congruencia. Se incluye la solución bajo esa hipótesis y un contraejemplo de 256 u² que conserva los datos escritos.

En el ejercicio 7 se respeta la posición de las letras del dibujo: A y B arriba, C y D abajo. El orden del borde es A–B–D–C.

En el ejercicio 14 se llama T al punto de tangencia para poder citarlo; en el original no tiene nombre. En el 16 se llama Q al vértice exterior.

Las figuras son esquemáticas. Las conclusiones se justifican mediante los datos y los teoremas; no se obtienen midiendo una imagen.

«Explorar» varía datos para comprobar una propiedad. Esas variaciones están señaladas y no reemplazan los datos de la solución escrita.

## Subir a GitHub sin mezclar con Álgebra

Crea un repositorio independiente, por ejemplo `Geometria_GP36`.

El ZIP principal es el paquete de entrega: **extráelo antes de subir**. No subas únicamente ese ZIP esperando que GitHub lo convierta en una web.

Todos los archivos públicos están en la misma carpeta; no hay carpetas de recursos que debas arrastrar. Sigue el orden exacto de `ARCHIVOS_GITHUB.txt`. Para cada archivo:

1. En la pestaña Code pulsa Add file > Upload files.
2. Elige el archivo y espera a que aparezca en la lista.
3. En el primer campo de Commit changes escribe, por ejemplo, «Agregar recursos de geometría».
4. Confirma el commit en la misma rama que estás usando.
5. Repite con el siguiente archivo. No hace falta crear una rama nueva en cada subida.

Se recomienda una subida y un commit por archivo para evitar repetir el problema de la carga anterior. Cada archivo del paquete está por debajo del límite de 25 MiB que GitHub indica para las subidas desde navegador.

`Fuentes_VSCode.zip` es un respaldo opcional del proyecto editable: puede mantenerse comprimido. Es distinto del ZIP principal que debes extraer.

### Si .nojekyll no aparece al subir

Ya lleva texto para evitar la dificultad de subir archivos vacíos. Si aún no aparece, entra a Add file > Create new file. En «Name your file» escribe exactamente `.nojekyll`. En el editor escribe `Sitio estatico.` y pulsa Commit changes. No añadas `.txt` al nombre.

### Activar GitHub Pages

1. Abre Settings > Pages.
2. En Build and deployment elige Source: Deploy from a branch.
3. Escoge **la rama donde subiste todos estos archivos**, que puede ser `main` o tener otro nombre.
4. Escoge la carpeta `/ (root)` y guarda.
5. Espera a que GitHub termine la publicación y abre el enlace que te muestre Pages.

El archivo `index.html` debe verse en la raíz de esa rama. Si la página muestra solo el README, comprueba la rama y la carpeta de publicación.

### Si algo no carga

- Si faltan los ejercicios: comprueba `lecciones.js` y `app.js` en la misma carpeta que `index.html`.
- Si faltan los dibujos: comprueba `figuras.js`.
- Si fallan los PDF: comprueba `documentos.js`. El PDF completo también está como archivo independiente.
- Si las fórmulas aparecen sin componer: comprueba `matematicas.js` y `styles.css`.
- Si ves una edición anterior: recarga con Ctrl+F5 después de terminar la publicación.

Documentación oficial consultada:
https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Editar en VS Code

Puedes editar directamente los archivos públicos extraídos del ZIP principal. Para disponer además de los contenidos estructurados, scripts de generación y comprobaciones, extrae `Fuentes_VSCode.zip` en otra carpeta y abre esa carpeta en VS Code.

La web funciona sin compilación. En el respaldo editable, abre `public/index.html`. Los scripts de Python y Node solo sirven para regenerar contenidos y PDF; no hacen falta para abrir o alojar la web.

Para regenerar el proyecto completo consulta `DESARROLLO.md` dentro del respaldo.

Este material no es un solucionario oficial de ESPOL. KaTeX se distribuye con su licencia MIT en `LICENCIA_KATEX.txt`. Los enunciados originales conservan la autoría de su institución de origen.
