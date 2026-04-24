let a = Number(prompt("Entrez le premier nombre :"));
let b = Number(prompt("Entrez le deuxième nombre :"));
console.log("Somme = " + (a + b));
console.log("Différence = " + (a - b));
console.log("Produit = " + (a * b));
if (b !== 0) {
    console.log("Quotient = " + (a / b));
} else {
    console.log("Division impossible (division par zéro)");
}
