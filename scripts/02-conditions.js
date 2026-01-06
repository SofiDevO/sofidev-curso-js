/*
================================
    CONDICIONALES EN JAVASCRIPT
================================

Los condicionales nos permiten que nuestro programa tome decisiones.
Son como preguntas que hacemos y dependiendo de la respuesta,
ejecutamos diferentes acciones. ¡Es como darle inteligencia a nuestro código!
*/

/*
=====================================
    1. ¿QUÉ SON LOS CONDICIONALES?
=====================================
*/

// Los condicionales evalúan si una condición es verdadera o falsa
// y ejecutan código diferente según el resultado

console.log("=== INTRODUCCIÓN A LOS CONDICIONALES ===");

// Imaginemos que queremos verificar si alguien puede votar
let edadPersona = 20;
console.log(`Edad de la persona: ${edadPersona} años`);

if (edadPersona >= 18) {
    console.log("Puede votar - Es mayor de edad");
} else {
    console.log("No puede votar - Es menor de edad");
}

/*
=====================================
    2. CONDICIONAL IF SIMPLE
=====================================

La estructura más básica: IF
Si la condición es verdadera, ejecuta el código dentro del bloque
*/

console.log("\n=== CONDICIONAL IF SIMPLE ===");

// Ejemplo 1: Verificar si hace frío
let temperatura = 15;
console.log(`Temperatura actual: ${temperatura}°C`);

if (temperatura < 18) {
    console.log("Mejor ponte un abrigo, hace frío");
}

// Ejemplo 2: Verificar si un producto tiene descuento
const precio = 50;
const tieneDescuento = true;

console.log(`Precio del producto: ${precio}€`);

if (tieneDescuento) {
    console.log("¡Este producto tiene descuento!");
}

// Ejemplo 3: Verificar si un número es positivo
let numero = 42;
console.log(`Número a evaluar: ${numero}`);

if (numero > 0) {
    console.log("El número es positivo");
}

/*
=====================================
    3. CONDICIONAL IF... ELSE
=====================================

IF...ELSE nos permite ejecutar código alternativo
cuando la condición es falsa
*/

console.log("\n=== CONDICIONAL IF... ELSE ===");

// Ejemplo 1: Saludo según la hora
let hora = 10;
console.log(`Hora actual: ${hora}:00`);

if (hora < 12) {
    console.log("Buenos días");
} else {
    console.log("Buenas tardes");
}

// Ejemplo 2: Verificar si un número es par o impar
let numeroParImpar = 7;
console.log(`Número a evaluar: ${numeroParImpar}`);

if (numeroParImpar % 2 === 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
}

// Ejemplo 3: Sistema de acceso
let tienePermiso = false;
console.log(`¿Tiene permiso de acceso? ${tienePermiso}`);

if (tienePermiso) {
    console.log("Acceso permitido - Bienvenido");
} else {
    console.log("Acceso denegado - Contacte al administrador");
}

/*
=====================================
    4. CONDICIONAL IF... ELSE IF... ELSE
=====================================

Cuando necesitamos evaluar múltiples condiciones,
usamos ELSE IF para crear una cadena de verificaciones
*/

console.log("\n=== CONDICIONAL IF... ELSE IF... ELSE ===");

// Ejemplo 1: Sistema de calificaciones
let nota = 85;
console.log(`Calificación obtenida: ${nota} puntos`);

if (nota >= 90) {
    console.log("Excelente - ¡Felicitaciones!");
} else if (nota >= 70) {
    console.log("Aprobado - Buen trabajo");
} else if (nota >= 50) {
    console.log("Suficiente - Puedes mejorar");
} else {
    console.log("Reprobado - Necesitas estudiar más");
}

// Ejemplo 2: Recomendación de ropa según el clima
let temperaturaClima = 25;
console.log(`Temperatura: ${temperaturaClima}°C`);

if (temperaturaClima > 30) {
    console.log("Hace mucho calor - Usa ropa ligera y protector solar");
} else if (temperaturaClima > 20) {
    console.log("Clima agradable - Ropa cómoda");
} else if (temperaturaClima > 10) {
    console.log("Un poco fresco - Lleva una chaqueta");
} else {
    console.log("Hace frío - Abrígate bien");
}

// Ejemplo 3: Categorías de edad
let edadCategoria = 35;
console.log(`Edad: ${edadCategoria} años`);

if (edadCategoria < 13) {
    console.log("Niño/a");
} else if (edadCategoria < 20) {
    console.log("Adolescente");
} else if (edadCategoria < 65) {
    console.log("Adulto/a");
} else {
    console.log("Adulto/a mayor");
}

/*
=====================================
    5. CONDICIONAL SWITCH
=====================================

SWITCH es útil cuando queremos comparar una variable
con múltiples valores específicos. Es más limpio que
muchos IF...ELSE IF cuando comparamos exactamente valores.
*/

console.log("\n=== CONDICIONAL SWITCH ===");

// Ejemplo 1: Días de la semana
let dia = "miércoles";
console.log(`Día seleccionado: ${dia}`);

switch (dia) {
    case "lunes":
        console.log("Inicio de semana - ¡A trabajar con energía!");
        break;
    case "martes":
        console.log("Martes - El día está avanzando");
        break;
    case "miércoles":
        console.log("Mitad de semana - ¡Ya vamos por la mitad!");
        break;
    case "jueves":
        console.log("Jueves - Casi llegamos al viernes");
        break;
    case "viernes":
        console.log("¡Viernes! - Casi fin de semana");
        break;
    case "sábado":
    case "domingo":
        console.log("Fin de semana - ¡A descansar!");
        break;
    default:
        console.log("Día no válido");
}

// Ejemplo 2: Menú de opciones
let opcionMenu = 2;
console.log(`Opción seleccionada: ${opcionMenu}`);

switch (opcionMenu) {
    case 1:
        console.log("Has elegido Pizza - ¡Excelente elección!");
        break;
    case 2:
        console.log("Has elegido Hamburguesa - ¡Qué rica!");
        break;
    case 3:
        console.log("Has elegido Tacos - ¡Deliciosos!");
        break;
    case 4:
        console.log("Has elegido Sopa - ¡Perfecta para el frío!");
        break;
    default:
        console.log("Opción no válida - Selecciona del 1 al 4");
}

// Ejemplo 3: Semáforo
let colorSemaforo = "verde";
console.log(`Color del semáforo: ${colorSemaforo}`);

switch (colorSemaforo) {
    case "rojo":
        console.log("ALTO - No puedes pasar");
        break;
    case "amarillo":
        console.log("PRECAUCIÓN - Prepárate para parar");
        break;
    case "verde":
        console.log("ADELANTE - Puedes pasar");
        break;
    default:
        console.log("Color de semáforo no válido");
}

/*
=====================================
    6. OPERADOR TERNARIO
=====================================

El operador ternario es una forma corta de escribir IF...ELSE
cuando queremos asignar un valor basado en una condición.
Formato: condición ? valorSiVerdadero : valorSiFalso
*/

console.log("\n=== OPERADOR TERNARIO ===");

// Ejemplo 1: Verificar acceso (forma tradicional vs ternario)
let edadAcceso = 20;
console.log(`Edad: ${edadAcceso} años`);

// Forma tradicional con IF...ELSE
let mensajeTradiciional;
if (edadAcceso >= 18) {
    mensajeTradiciional = "Acceso permitido";
} else {
    mensajeTradiciional = "Acceso denegado";
}
console.log("Método tradicional:", mensajeTradiciional);

// Forma corta con operador ternario
let mensajeTernario = edadAcceso >= 18 ? "Acceso permitido" : "Acceso denegado";
console.log("Método ternario:", mensajeTernario);

// Ejemplo 2: Determinar si es fin de semana
let diaSemana = "sábado";
let esFinesSemana = (diaSemana === "sábado" || diaSemana === "domingo")
    ? "¡Es fin de semana!"
    : "Es día de semana";
console.log(`${diaSemana}: ${esFinesSemana}`);

// Ejemplo 3: Precio con descuento
let precioOriginal = 100;
let esCliente = true;
let precioFinal = esCliente ? precioOriginal * 0.9 : precioOriginal;

console.log(`Precio original: ${precioOriginal}€`);
console.log(`Es cliente: ${esCliente}`);
console.log(`Precio final: ${precioFinal}€`);

/*
=====================================
    7. OPERADORES DE COMPARACIÓN
=====================================

Estos operadores nos ayudan a crear las condiciones
que evaluamos en nuestros condicionales
*/

console.log("\n=== OPERADORES DE COMPARACIÓN ===");

let a = 10;
let b = 20;
let c = "10";

console.log(`Variables: a = ${a}, b = ${b}, c = "${c}"`);

// Igualdad (==) - Compara valor, permite conversión de tipo
console.log(`a == c: ${a == c}`); // true (10 == "10")

// Igualdad estricta (===) - Compara valor y tipo
console.log(`a === c: ${a === c}`); // false (número vs string)

// Desigualdad (!=)
console.log(`a != b: ${a != b}`); // true

// Desigualdad estricta (!==)
console.log(`a !== c: ${a !== c}`); // true

// Mayor que (>)
console.log(`b > a: ${b > a}`); // true

// Menor que (<)
console.log(`a < b: ${a < b}`); // true

// Mayor o igual que (>=)
console.log(`a >= 10: ${a >= 10}`); // true

// Menor o igual que (<=)
console.log(`a <= b: ${a <= b}`); // true

/*
=====================================
    8. OPERADORES LÓGICOS
=====================================

Nos permiten combinar múltiples condiciones
*/

console.log("\n=== OPERADORES LÓGICOS ===");

let usuario = "admin";
let contraseña = "123456";
let intentos = 2;

// AND (&&) - Todas las condiciones deben ser verdaderas
if (usuario === "admin" && contraseña === "123456" && intentos < 3) {
    console.log("Login exitoso con AND");
}

// OR (||) - Al menos una condición debe ser verdadera
let esAdmin = usuario === "admin";
let esModerador = usuario === "moderador";

if (esAdmin || esModerador) {
    console.log("Tienes permisos especiales con OR");
}

// NOT (!) - Invierte el valor booleano
let estaBloqueado = false;
if (!estaBloqueado) {
    console.log("Usuario no está bloqueado");
}

/*
=====================================
    9. EJEMPLOS PRÁCTICOS COMPLETOS
=====================================
*/

console.log("\n=== EJEMPLOS PRÁCTICOS ===");

// Ejemplo 1: Sistema de login completo
function verificarLogin(usuario, password, intentosRestantes) {
    console.log(`\n--- Intento de login ---`);
    console.log(`Usuario: ${usuario}`);

    if (intentosRestantes <= 0) {
        console.log("Cuenta bloqueada - Demasiados intentos fallidos");
    } else if (usuario === "admin" && password === "secreto123") {
        console.log("Login exitoso - Bienvenido administrador");
    } else if (usuario === "user" && password === "password") {
        console.log("Login exitoso - Bienvenido usuario");
    } else {
        console.log(`Credenciales incorrectas - Intentos restantes: ${intentosRestantes - 1}`);
    }
}

// Probamos el sistema
verificarLogin("admin", "secreto123", 3);
verificarLogin("user", "wrongpass", 2);
verificarLogin("hacker", "123456", 0);

// Ejemplo 2: Calculadora de descuentos
function calcularDescuento(precio, codigoCliente, cantidadProductos) {
    console.log(`\n--- Calculadora de Descuentos ---`);
    console.log(`Precio base: ${precio}€`);
    console.log(`Código de cliente: ${codigoCliente}`);
    console.log(`Cantidad: ${cantidadProductos} productos`);

    let descuento = 0;
    let razonDescuento = [];

    // Descuento por tipo de cliente
    if (codigoCliente === "VIP") {
        descuento += 20;
        razonDescuento.push("Cliente VIP: 20%");
    } else if (codigoCliente === "PREMIUM") {
        descuento += 10;
        razonDescuento.push("Cliente Premium: 10%");
    }

    // Descuento por cantidad
    if (cantidadProductos >= 10) {
        descuento += 15;
        razonDescuento.push("Compra al por mayor: 15%");
    } else if (cantidadProductos >= 5) {
        descuento += 5;
        razonDescuento.push("Compra múltiple: 5%");
    }

    let precioFinal = precio * (1 - descuento / 100);

    console.log(`Descuentos aplicados: ${razonDescuento.join(", ")}`);
    console.log(`Descuento total: ${descuento}%`);
    console.log(`Precio final: ${precioFinal.toFixed(2)}€`);
    console.log(`Ahorro: ${(precio - precioFinal).toFixed(2)}€`);
}

// Probamos la calculadora
calcularDescuento(100, "VIP", 12);
calcularDescuento(50, "NORMAL", 3);
calcularDescuento(200, "PREMIUM", 8);

/*
=====================================
    10. BUENAS PRÁCTICAS
=====================================
*/

console.log("\n=== BUENAS PRÁCTICAS ===");

// RECOMENDADO:
// 1. Usa === en lugar de == para comparaciones
let valor1 = 5;
let valor2 = "5";

if (valor1 === 5) {  // Correcto - comparación estricta
    console.log("Comparación estricta correcta");
}

// 2. Usa nombres descriptivos para las condiciones
let edadMinimaPararVotar = 18;
let edadUsuario = 20;
let puedeVotar = edadUsuario >= edadMinimaPararVotar;

if (puedeVotar) {  // Fácil de entender
    console.log("Condición clara y descriptiva");
}

// 3. Evita condicionales anidados muy profundos
let puntuacion = 85;
let tiempo = 30;
let bonus = false;

// Mejor: condiciones claras
if (puntuacion >= 80 && tiempo <= 60 && bonus) {
    console.log("Estructura condicional clara");
}

// 4. Usa switch para múltiples valores específicos
let categoria = "premium";
switch (categoria) {  // Más claro que múltiples if
    case "basic":
        console.log("Plan básico");
        break;
    case "premium":
        console.log("Plan premium seleccionado");
        break;
    default:
        console.log("Plan no reconocido");
}

console.log("\n=== FIN DE LA CLASE DE CONDICIONALES ===");

/*
=====================================
    EJERCICIOS PARA PRACTICAR
=====================================

¡Ahora es tu turno! Intenta resolver estos ejercicios:

1. Crea un programa que determine si un año es bisiesto
   (divisible por 4, pero no por 100, excepto si es divisible por 400)

2. Haz un sistema que recomiende actividades según el clima:
   - Si llueve: "Quédate en casa"
   - Si hace sol: "Ve al parque"
   - Si está nublado: "Perfecto para caminar"

3. Crea un convertidor de calificaciones:
   - 90-100: A
   - 80-89: B
   - 70-79: C
   - 60-69: D
   - 0-59: F

4. Sistema de edad para cine:
   - <13: Película infantil
   - 13-17: Película para adolescentes
   - 18+: Cualquier película
*/

console.log("\n--- ESPACIO PARA TUS EJERCICIOS ---");

// Ejercicio 1: Año bisiesto (ejemplo de solución)
let año = 2024;
console.log(`¿Es ${año} un año bisiesto?`);

if ((año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0)) {
    console.log("Sí, es año bisiesto");
} else {
    console.log("No es año bisiesto");
}

// ¡Ahora intenta resolver los otros ejercicios por tu cuenta!