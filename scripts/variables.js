/*
================================
    VARIABLES EN JAVASCRIPT
================================

Las variables son contenedores donde almacenamos datos que podemos
usar y modificar en nuestro programa. Es como tener cajas con etiquetas
donde guardamos diferentes tipos de información.
*/


/*
=====================================
    1. ¿QUÉ ES UNA VARIABLE?
=====================================
*/

// Una variable es un espacio en la memoria donde guardamos un valor
// Piensa en ella como una caja con una etiqueta

let miPrimeraVariable = "¡Hola mundo!";
console.log("Mi primera variable contiene:", miPrimeraVariable);

/*
======================================
    2. TIPOS DE DECLARACIONES
======================================

En JavaScript moderno tenemos 3 formas de declarar variables:
- let: para valores que pueden cambiar
- const: para valores que NO cambian (constantes)
- var: forma antigua (mejor evitar)
*/

// EJEMPLOS CON LET

// LET: podemos cambiar su valor después
let nombre = "Ana";
console.log("Nombre inicial:", nombre);

nombre = "Carlos"; // Podemos cambiar el valor
console.log("Nombre cambiado:", nombre);

let edad = 25;
console.log("Edad:", edad);

edad = edad + 1; // Podemos hacer operaciones
console.log("Edad después de un año:", edad);

// EJEMPLOS CON CONST

// CONST: el valor NO puede cambiar
const pais = "España";
console.log("País:", pais);

const PI = 3.14159;
console.log("El valor de PI es:", PI);

// Si intentas cambiar una const, obtienes un error:
// pais = "Francia"; // ERROR: Esto daría error
// PI = 3.14;        // ERROR: Esto también daría error

/*
=====================================
    3. TIPOS DE DATOS BÁSICOS
=====================================
*/

// TIPOS DE DATOS QUE PODEMOS GUARDAR:

// Texto (String)
const mensaje = "Esto es un texto";
const otroMensaje = 'También podemos usar comillas simples';

console.log("Texto 1:", mensaje);
console.log("Texto 2:", otroMensaje);

// Números (Number)
const numeroEntero = 42;
const numeroDecimal = 3.14;
console.log("Número entero:", numeroEntero);
console.log("Número decimal:", numeroDecimal);

// Verdadero o falso (Boolean)
const esEstudiante = true;
const tieneDescuento = false;

console.log("¿Es estudiante?", esEstudiante);
console.log("¿Tiene descuento?", tieneDescuento);

/*
=====================================
    4. ALCANCE DE LAS VARIABLES
=====================================

El "alcance" significa dónde puede ser usada una variable
*/

// ALCANCE DE LAS VARIABLES

let colorFavorito = "azul"; // Esta variable existe en todo el archivo

if (true) {
    // Variables dentro de un bloque { }
    let colorSecundario = "verde";
    console.log("Dentro del bloque - Color favorito:", colorFavorito);
    console.log("Dentro del bloque - Color secundario:", colorSecundario);
}

console.log("Fuera del bloque - Color favorito:", colorFavorito);
// console.log("Fuera del bloque - Color secundario:", colorSecundario);
// ERROR: Esta línea daría error porque colorSecundario solo existe dentro del bloque
/*=====================================
    5. EJEMPLOS PRÁCTICOS
=====================================
*/

// Ejemplos prácticos usando variables

// Calculadora simple
const precio = 100;
const descuento = 15; // 15%
let precioFinal = precio - (precio * descuento / 100);
console.log(`Precio original: ${precio}€`);  /* intenta correr esto en la consola */
console.log(`Descuento: ${descuento}%`); /* intenta correr esto en la consola */
console.log(`Precio final: ${precioFinal}€`); /* intenta correr esto en la consola */

// Información personal
const nombre_completo = "María García";
let puntos = 0;

console.log(`Jugador: ${nombre_completo}`);
console.log(`Puntos iniciales: ${puntos}`);

// Simulamos ganar puntos
puntos = puntos + 50;
console.log(`Puntos después de la primera partida: ${puntos}`);

puntos += 25; // Forma corta de sumar
console.log(`Puntos después de la segunda partida: ${puntos}`);

// Trabajando con texto
let saludo = "Hola";
let destinatario = "mundo";
let mensaje_completo = saludo + " " + destinatario + "!";

console.log("Mensaje completo:", mensaje_completo);

// Usando template literals (plantillas de texto)
let mensajeModerno = `${saludo} ${destinatario}! ¿Cómo estás?`;
console.log("Mensaje moderno:", mensajeModerno);

/*
=====================================
    6. BUENAS PRÁCTICAS
=====================================
*/

// Buenas prácticas al usar variables

// RECOMENDADO:
// - Usa const cuando el valor no vaya a cambiar
// - Usa let cuando necesites cambiar el valor
// - Usa nombres descriptivos para tus variables

const TASA_IVA = 0.21;           // Constante con nombre descriptivo
let cantidadProductos = 5;       // Variable que puede cambiar
let precioSinIva = 50;          // Nombre que explica qué contiene

// EVITAR:
// - Nombres poco descriptivos
// - let x = 10;                 // ¿Qué representa x?
// - var miVariable = "algo";    // Mejor usar let o const

let totalConIva = precioSinIva + (precioSinIva * TASA_IVA);
console.log(`Productos: ${cantidadProductos}`);
console.log(`Precio sin IVA: ${precioSinIva}€`);
console.log(`Total con IVA: ${totalConIva}€`);

console.log("\n=== FIN DE LA CLASE DE VARIABLES ===");

/*
=====================================
    EJERCICIO PARA PRACTICAR
=====================================

Intenta crear tus propias variables:
1. Tu nombre (usa const)
2. Tu edad (usa let)
3. Si eres estudiante (usa const con true/false)
4. Calcula tu edad el próximo año
5. Muestra todo en la consola

Ejemplo de solución:
*/

console.log("\n--- Mi información personal ---");
const miNombre = "Tu nombre aquí";
let miEdad = 20;
const soyEstudiante = true;

miEdad = miEdad + 1; // Mi edad el próximo año

console.log(`Me llamo: ${miNombre}`);
console.log(`Mi edad actual: ${miEdad - 1} años`);
console.log(`Mi edad el próximo año: ${miEdad} años`);
console.log(`¿Soy estudiante? ${soyEstudiante}`);

// ¡Ahora intenta crear tus propios ejemplos!