// ==========================================================
// Referencias a elementos del DOM
// ==========================================================
const btnEvaluar = document.getElementById("btnEvaluar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnListar = document.getElementById("btnListar");
const btnBuscar = document.getElementById("btnBuscar");

btnEvaluar.addEventListener("click", evaluarEstudiante);
btnLimpiar.addEventListener("click", limpiarFormulario);
btnListar.addEventListener("click", listarEstudiantes);
btnBuscar.addEventListener("click", buscarEstudiante);

// Ejercicio 11: arreglo global donde se guarda cada estudiante evaluado correctamente
const historialEstudiantes = [];

// ==========================================================
// Función principal: se ejecuta al hacer clic en "Evaluar"
// ==========================================================
function evaluarEstudiante() {
    const nombre = document.getElementById("nombre").value.trim();
    const carrera = document.getElementById("carrera").value;
    const nota1Texto = document.getElementById("nota1").value;
    const nota2Texto = document.getElementById("nota2").value;
    const nota3Texto = document.getElementById("nota3").value;
    const nota4Texto = document.getElementById("nota4").value;

    if (nombre === "" || carrera === "" || nota1Texto === "" || nota2Texto === "" || nota3Texto === "" || nota4Texto === "") {
        mostrarResultado("Por favor, complete todos los campos.", "warning");
        return;
    }

    if (!validarNombre5caracteres(nombre)) {
        mostrarResultado("El nombre debe tener al menos 5 caracteres.", "warning");
        return;
    }

    // Ejercicio 1 y 2: se leen las 4 notas, Number() ya admite decimales (ej: 15.5)
    const notas = [Number(nota1Texto), Number(nota2Texto), Number(nota3Texto), Number(nota4Texto)];

    if (existeNotaInvalida(notas)) {
        mostrarResultado("Por favor, ingrese notas válidas entre 0 y 20.", "warning");
        return;
    }

    // ---- Cálculos ----
    const promedio = calcularPromedio(notas);
    const estado = clasificarEstado(promedio);
    const promedioEspecial = calcularPromedioEspecial(notas);      // Ejercicio 6
    const { notaAlta, notaBaja } = notaAltayBaja(notas);            // Ejercicio 7
    const rendimiento = clasificarRendimiento(promedio);            // Ejercicio 10
    const recomendacion = generarRecomendacion(promedio);           // Ejercicio 9
    const porcentajeBeca = calcularBeca(promedio, carrera);         // Ejercicio 4

    // Ejercicio 20: objeto final del estudiante con todos los datos juntos
    const estudiante = {
        nombre: nombre,
        carrera: carrera,
        notas: notas,
        promedio: promedio,
        promedioEspecial: promedioEspecial,
        notaAlta: notaAlta,
        notaBaja: notaBaja,
        estado: estado,
        rendimiento: rendimiento,
        beca: porcentajeBeca,
        recomendacion: recomendacion
    };

    // ---- Mostrar todo en pantalla ----
    mostrarResultado(construirMensaje(estudiante), obtenerColorEstado(estado));
    mostrarBeca(estudiante);
    mostrarPromedioEspecial(estudiante);
    mostrarRecomendacion(estudiante);
    mostrarJSON(estudiante);

    // Ejercicio 12: no se guarda un nombre repetido en el historial
    if (nombreRepetido(nombre)) {
        mostrarAviso(`"${nombre}" ya había sido evaluado antes, por eso no se agregó de nuevo al historial.`, "warning");
    } else {
        historialEstudiantes.push(estudiante);
        mostrarAviso(`Estudiante guardado en el historial. Total registrados: ${historialEstudiantes.length}`, "light border");
    }
}

// ==========================================================
// Cálculos básicos
// ==========================================================
function calcularPromedio(notas) {
    let suma = 0;
    for (const nota of notas) {
        suma += nota;
    }
    return suma / notas.length;
}

// Ejercicio 6: promedio especial, ignorando la nota más baja
function calcularPromedioEspecial(notas) {
    const { notaBaja } = notaAltayBaja(notas);
    let suma = 0;
    let cantidadUsada = 0;
    let yaSeQuitoUna = false; // así solo se descarta UNA nota, aunque la más baja se repita

    for (const nota of notas) {
        if (nota === notaBaja && !yaSeQuitoUna) {
            yaSeQuitoUna = true;
            continue; // se salta esta nota, no se suma
        }
        suma += nota;
        cantidadUsada++;
    }

    return suma / cantidadUsada;
}

function clasificarEstado(promedio) {
    if (promedio >= 14) {
        return "Aprobado";
    } else if (promedio >= 10) {
        return "Recuperación";
    } else {
        return "Reprobado";
    }
}

// Ejercicio 10: clasificación de rendimiento académico
function clasificarRendimiento(promedio) {
    if (promedio >= 18) {
        return "Alto";
    } else if (promedio >= 14) {
        return "Medio";
    } else if (promedio >= 10) {
        return "Básico";
    } else {
        return "Bajo";
    }
}

// Ejercicio 9: recomendación académica según el promedio
function generarRecomendacion(promedio) {
    if (promedio >= 18) {
        return "Mantener el desempeño y apoyar a compañeros.";
    } else if (promedio >= 14) {
        return "Reforzar temas específicos.";
    } else if (promedio >= 10) {
        return "Asistir a tutorías y practicar ejercicios.";
    } else {
        return "Repetir contenidos base y solicitar acompañamiento.";
    }
}

function existeNotaInvalida(notas) {
    for (const nota of notas) {
        if (Number.isNaN(nota) || nota < 0 || nota > 20) {
            return true;
        }
    }
    return false;
}

function obtenerColorEstado(estado) {
    switch (estado) {
        case "Aprobado":
            return "success";
        case "Recuperación":
            return "warning";
        case "Reprobado":
            return "danger";
        default:
            return "secondary";
    }
}

// Ejercicio 7: nota más alta y más baja
function notaAltayBaja(notas) {
    const notaAlta = Math.max(...notas);
    const notaBaja = Math.min(...notas);
    return { notaAlta, notaBaja };
}

// Ejercicio 8: cuenta cuántas notas están aprobadas, en recuperación y reprobadas
function numeroNotasAprobadas(notas) {
    let cantidadAprobadas = 0;
    let cantidadReprobadas = 0;
    let cantidadRecuperacion = 0;

    for (const nota of notas) {
        if (nota >= 14) {
            cantidadAprobadas++;
        } else if (nota >= 10) {
            cantidadRecuperacion++;
        } else {
            cantidadReprobadas++;
        }
    }

    return { cantidadAprobadas, cantidadRecuperacion, cantidadReprobadas };
}

function validarNombre5caracteres(nombre) {
    return nombre.length >= 5;
}

// ==========================================================
// Beca (Ejercicios 3, 4 y 5)
// Carreras válidas: TI, Software, Sistemas
// ==========================================================
function calcularBeca(promedio, carrera) {
    if (carrera === "TI" && promedio > 18) {
        return 100;
    } else if (carrera === "Software" && promedio > 17) {
        return 80;
    } else if (carrera === "Sistemas" && promedio > 16) {
        return 60;
    } else {
        return 0;
    }
}

// Ejercicio 5: color de Bootstrap según el porcentaje de beca
function colorBeca(porcentajeBeca) {
    if (porcentajeBeca === 100) {
        return "success";  // verde
    } else if (porcentajeBeca === 80) {
        return "primary";  // azul
    } else if (porcentajeBeca === 60) {
        return "warning";  // amarillo
    } else {
        return "secondary"; // gris
    }
}

// ==========================================================
// Funciones para mostrar información en pantalla
// ==========================================================
function construirMensaje(estudiante) {
    const { cantidadAprobadas, cantidadRecuperacion, cantidadReprobadas } = numeroNotasAprobadas(estudiante.notas);

    return `Promedio: ${estudiante.promedio.toFixed(2)}/20 - Estado: ${estudiante.estado} - Rendimiento: ${estudiante.rendimiento} - ` +
        `Nota más alta: ${estudiante.notaAlta} - Nota más baja: ${estudiante.notaBaja} - ` +
        `Notas aprobadas: ${cantidadAprobadas}, en recuperación: ${cantidadRecuperacion}, reprobadas: ${cantidadReprobadas}`;
}

function mostrarResultado(mensaje, tipo) {
    const resultado = document.getElementById("resultado");
    resultado.className = `alert alert-${tipo} mt-4`;
    resultado.textContent = mensaje;
}

function mostrarBeca(estudiante) {
    const beca = document.getElementById("resultadoBeca");
    beca.className = `alert alert-${colorBeca(estudiante.beca)} mt-4`;

    if (estudiante.beca > 0) {
        beca.textContent = `¡Felicidades! Obtuvo una beca del ${estudiante.beca}%.`;
    } else {
        beca.textContent = "No aplica para beca.";
    }
}

// Ejercicio 6: mostrar el promedio especial
function mostrarPromedioEspecial(estudiante) {
    const div = document.getElementById("promedioEspecialDiv");
    div.className = "alert alert-info mt-4";
    div.textContent = `Promedio especial (sin la nota más baja): ${estudiante.promedioEspecial.toFixed(2)}/20`;
}

// Ejercicio 9: mostrar la recomendación
function mostrarRecomendacion(estudiante) {
    const div = document.getElementById("recomendacionDiv");
    div.className = "alert alert-secondary mt-4";
    div.textContent = `Recomendación: ${estudiante.recomendacion}`;
}

function mostrarAviso(mensaje, tipo) {
    const aviso = document.getElementById("avisoHistorial");
    aviso.className = `alert alert-${tipo} mt-2`;
    aviso.textContent = mensaje;
}

function mostrarJSON(estudiante) {
    const salida = document.getElementById("salidaJSON");
    salida.classList.remove("d-none");
    salida.textContent = JSON.stringify(estudiante, null, 2);
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("nota4").value = "";

    document.getElementById("resultado").className = "alert mt-4 d-none";
    document.getElementById("resultadoBeca").className = "alert mt-4 d-none";
    document.getElementById("promedioEspecialDiv").className = "alert mt-4 d-none";
    document.getElementById("recomendacionDiv").className = "alert mt-4 d-none";
    document.getElementById("avisoHistorial").className = "alert mt-2 d-none";
    document.getElementById("salidaJSON").classList.add("d-none");
}

// ==========================================================
// Historial de estudiantes (Ejercicios 11 al 19)
// ==========================================================

// Ejercicio 12: revisa si ya existe un estudiante con ese nombre en el historial
function nombreRepetido(nombre) {
    for (const estudiante of historialEstudiantes) {
        if (estudiante.nombre.toLowerCase() === nombre.toLowerCase()) {
            return true;
        }
    }
    return false;
}

// Ejercicio 13 y 18: construye la tabla del historial, ordenada de mayor a menor promedio (ranking)
function listarEstudiantes() {
    const cuerpoTabla = document.getElementById("cuerpoTablaHistorial");
    const tablaContenedor = document.getElementById("tablaHistorialContenedor");
    cuerpoTabla.innerHTML = "";

    if (historialEstudiantes.length === 0) {
        mostrarAviso("Todavía no hay estudiantes evaluados en el historial.", "warning");
        tablaContenedor.classList.add("d-none");
        document.getElementById("estadisticasCurso").classList.add("d-none");
        return;
    }

    // slice() crea una copia del arreglo para no desordenar el historial original
    const ranking = historialEstudiantes.slice().sort(function (a, b) {
        return b.promedio - a.promedio; // de mayor a menor
    });

    for (const estudiante of ranking) {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${estudiante.nombre}</td>
            <td>${estudiante.carrera}</td>
            <td>${estudiante.promedio.toFixed(2)}</td>
            <td>${estudiante.estado}</td>
            <td>${estudiante.rendimiento}</td>
            <td>${estudiante.beca}%</td>
        `;
        cuerpoTabla.appendChild(fila);
    }

    tablaContenedor.classList.remove("d-none");
    mostrarEstadisticasCurso();
}

// Ejercicios 14, 15, 16 y 19: total de estudiantes, conteo por estado,
// promedio general del curso, y estudiante con mayor/menor promedio
function mostrarEstadisticasCurso() {
    const total = historialEstudiantes.length;

    let sumaPromedios = 0;
    let aprobados = 0;
    let recuperacion = 0;
    let reprobados = 0;
    let mejorEstudiante = historialEstudiantes[0];
    let peorEstudiante = historialEstudiantes[0];

    for (const estudiante of historialEstudiantes) {
        sumaPromedios += estudiante.promedio;

        if (estudiante.estado === "Aprobado") {
            aprobados++;
        } else if (estudiante.estado === "Recuperación") {
            recuperacion++;
        } else {
            reprobados++;
        }

        if (estudiante.promedio > mejorEstudiante.promedio) {
            mejorEstudiante = estudiante;
        }
        if (estudiante.promedio < peorEstudiante.promedio) {
            peorEstudiante = estudiante;
        }
    }

    const promedioGeneral = sumaPromedios / total;

    const div = document.getElementById("estadisticasCurso");
    div.className = "alert alert-primary mt-3";
    div.innerHTML = `
        <strong>Total de estudiantes evaluados:</strong> ${total}<br>
        <strong>Aprobados:</strong> ${aprobados} |
        <strong>Recuperación:</strong> ${recuperacion} |
        <strong>Reprobados:</strong> ${reprobados}<br>
        <strong>Promedio general del curso:</strong> ${promedioGeneral.toFixed(2)}/20<br>
        <strong>Mejor promedio:</strong> ${mejorEstudiante.nombre} (${mejorEstudiante.promedio.toFixed(2)})<br>
        <strong>Menor promedio:</strong> ${peorEstudiante.nombre} (${peorEstudiante.promedio.toFixed(2)})
    `;
}

// Ejercicio 17: buscar un estudiante por nombre dentro del historial
function buscarEstudiante() {
    const nombreBuscado = document.getElementById("buscarNombre").value.trim().toLowerCase();
    const divResultado = document.getElementById("resultadoBusqueda");

    if (nombreBuscado === "") {
        divResultado.className = "alert alert-warning mt-3";
        divResultado.textContent = "Escriba un nombre para buscar.";
        return;
    }

    let encontrado = null;
    for (const estudiante of historialEstudiantes) {
        if (estudiante.nombre.toLowerCase().includes(nombreBuscado)) {
            encontrado = estudiante;
            break;
        }
    }

    if (encontrado) {
        divResultado.className = "alert alert-success mt-3";
        divResultado.textContent = `${encontrado.nombre} - Carrera: ${encontrado.carrera} - Promedio: ${encontrado.promedio.toFixed(2)} - Estado: ${encontrado.estado} - Beca: ${encontrado.beca}%`;
    } else {
        divResultado.className = "alert alert-danger mt-3";
        divResultado.textContent = "No se encontró ningún estudiante con ese nombre.";
    }
}