# Evaluador Académico — Taller: Construcción de interacciones web

Proyecto desarrollado para el taller **"Construcción de interacciones web"**, de la materia Fundamentos de Sistemas Web. Amplía el evaluador académico construido en clase, aplicando funciones, eventos, validaciones, arreglos, objetos, estructuras condicionales, ciclos, manipulación del DOM y componentes visuales con Bootstrap.

## Propósito del proyecto

La aplicación permite ingresar el nombre, la carrera y cuatro notas de un estudiante, y calcula automáticamente su promedio, estado académico, rendimiento, beca y recomendación. Además, mantiene un historial de todos los estudiantes evaluados durante la sesión, permitiendo listarlos en una tabla (ranking), consultar estadísticas del curso y buscar a un estudiante por nombre.

## Funcionalidades implementadas

- Formulario con nombre, carrera y **cuatro notas** (con soporte para decimales, mostradas con `toFixed(2)`).
- Selector de carrera con las opciones **TI**, **Software** y **Sistemas**.
- Cálculo del **promedio** y clasificación del **estado académico** (Aprobado, Recuperación, Reprobado).
- Cálculo de la **beca académica** según carrera y promedio, con mensaje de color distinto según el porcentaje (verde 100 %, azul 80 %, amarillo 60 %, gris sin beca).
- **Promedio especial**, calculado sin tomar en cuenta la nota más baja.
- Identificación de la **nota más alta y más baja** del estudiante.
- Conteo de notas **aprobadas, en recuperación y reprobadas**.
- **Recomendación académica** y **clasificación de rendimiento** (Alto, Medio, Básico, Bajo) según el promedio.
- **Historial global de estudiantes evaluados**, con validación para evitar nombres repetidos.
- Botón para **listar el historial** en una tabla, ordenado como **ranking** de mayor a menor promedio.
- **Estadísticas del curso**: total de estudiantes, conteo de aprobados/recuperación/reprobados, promedio general y estudiante con mayor y menor promedio.
- Campo de **búsqueda de estudiante por nombre** dentro del historial.
- Objeto final del estudiante con todos los datos calculados, mostrado también en formato **JSON**.
- Interfaz construida con **Bootstrap 5** (alerts, tablas, formularios) para reflejar cada resultado visualmente.

## Cómo ejecutar la aplicación

1. Descargar o clonar este repositorio.
2. Abrir el archivo `index.html` directamente en el navegador (doble clic, o clic derecho → "Abrir con" → tu navegador).
3. Completar el formulario (nombre, carrera y las cuatro notas) y presionar **Evaluar** para ver el resultado, la beca, el promedio especial, la recomendación y el JSON generado.
4. Presionar **Limpiar** para vaciar el formulario y los resultados mostrados.
5. Evaluar varios estudiantes y luego presionar **Mostrar historial y estadísticas** para ver la tabla con el ranking y las estadísticas generales del curso.
6. Escribir un nombre (completo o parcial) en el campo de búsqueda y presionar **Buscar** para consultar un estudiante específico del historial.

No requiere instalación ni servidor: es una aplicación 100 % en el navegador (HTML, CSS y JavaScript), que usa Bootstrap 5 desde CDN.

## Estructura del proyecto

```
laboratorio-js-logica/
│
├── index.html               # Formulario y estructura visual (Bootstrap)
├── app.js                   # Lógica del evaluador, historial, beca, búsqueda, etc.
├── README.md                 # Este archivo
└── P2TallerBrionesEstefany.docx / informe_taller.pdf   # Informe del taller
```

## Tecnologías utilizadas

- HTML5
- JavaScript (ES6+, vanilla, sin frameworks)
- Bootstrap 5.3

## Autoría

Estefany Briones — Taller: Construcción de interacciones web.
