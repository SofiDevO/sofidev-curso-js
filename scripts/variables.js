// let nombre = "Sofía";
// console.log(nombre);

// const color = "azul";

// console.log(color);

// let saludo = "Hola mundo";

// esta es una variable de bloque
if (true) {
  let saludo = "Hola mundo";
  console.log(saludo); // Funciona aquí
}

// console.log(saludo); // Error: saludo no está definido aquí
// Las Variables en JavaScript

// En JavaScript, las variables se utilizan para almacenar datos que pueden ser utilizados y manipulados en el programa.
// Hay tres formas principales de declarar variables: var, let y const.

// 1. Declaración con `var`:
// `var` tiene un alcance global o de función, y puede ser redeclarada y reasignada.
var nombre = "Juan";
console.log(nombre); // Juan

var nombre = "Pedro"; // Redeclaración permitida
console.log(nombre); // Pedro

// 2. Declaración con `let`:
// `let` tiene un alcance de bloque y puede ser reasignada, pero no redeclarada en el mismo ámbito.
let edad = 25;
console.log(edad); // 25

edad = 30; // Reasignación permitida
console.log(edad); // 30

// let edad = 35; // Error: no se puede redeclarar en el mismo ámbito

// 3. Declaración con `const`:
// `const` también tiene un alcance de bloque, pero no puede ser reasignada ni redeclarada.
const pais = "México";
console.log(pais); // México

// pais = "España"; // Error: no se puede reasignar una constante
// const pais = "Argentina"; // Error: no se puede redeclarar

// Alcance de bloque:
// Las variables declaradas con `let` y `const` solo existen dentro del bloque donde se declaran.
if (true) {
  let mensaje = "Hola desde el bloque";
  console.log(mensaje); // Funciona aquí
}
// console.log(mensaje); // Error: mensaje no está definido fuera del bloque

// Hoisting:
// Las variables declaradas con `var` se "elevan" al inicio de su ámbito, pero no se inicializan.
// Las variables declaradas con `let` y `const` también se "elevan", pero no pueden ser utilizadas antes de su declaración.
console.log(pruebaVar); // undefined (hoisting con `var`)
var pruebaVar = "Esto es una prueba";

// console.log(pruebaLet); // Error: no se puede acceder antes de la declaración
let pruebaLet = "Esto es otra prueba";

// Buenas prácticas:
// - Usa `const` de forma predeterminada para valores que no cambian.
// - Usa `let` para valores que necesitas reasignar.
// - Evita usar `var` en código moderno, ya que puede causar errores difíciles de depurar.