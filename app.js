
const num1 =+ prompt("ingrese el primer numero")
const num2 =+ prompt("Ingresa el segundo numero")
const num3 =+ prompt("Ingresa el tercer numero")

// Verificar si todos son iguales
if (num1 === num2 && num2 === num3) {

    console.log("Los números son iguales");

} else {

    // Guardar números en un arreglo
    let numeros = [num1, num2, num3];

    // Ordenar de menor a mayor
    numeros.sort((a, b) => a - b);

    console.log("De menor a mayor:");
    console.log(numeros.join(", "));

    console.log("De mayor a menor:");
    console.log(numeros.slice().reverse().join(", "));

    // Mostrar mayor, medio y menor
    console.log("Número menor:", numeros[0]);
    console.log("Número del centro:", numeros[1]);
    console.log("Número mayor:", numeros[2]);

    // Verificar si hay números iguales
    if (num1 === num2 || num1 === num3 || num2 === num3) {
        console.log("Hay números iguales");
    }
}