let peso: number = 75
let altura: number = 1.60
  
function CalcularIMC(peso: number, altura: number): string {
    let imc: number = peso / (altura * altura);
  
  if (imc < 18.5) {
    return "Abaixo do peso";
  } else if (imc >= 18.5 && imc < 24.9) {
    return "Peso normal";
  } else if (imc >= 25 && imc < 29.9) {
    return "Sobrepeso";
  } else if (imc >= 30 && imc < 34.9) {
    return "Obesidade grau 1";
  } else if (imc >= 35 && imc < 39.9) {
    return "Obesidade grau 2";
  } else {
    return "Obesidade grau 3";
  }

}

let resultado: string = CalcularIMC(peso, altura);
console.log(`O resultado do IMC é: ${resultado}`);