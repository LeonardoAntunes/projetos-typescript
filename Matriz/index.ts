import MatrizAleatoria from "./matriz.ts";

let teste1: MatrizAleatoria = new MatrizAleatoria(3,3)

let teste2: MatrizAleatoria = new MatrizAleatoria(10, 10)

console.log(teste1)
console.log(teste1.toString())
console.log(teste1.somaLinhaColuna())
console.log(teste1.toString())
console.log(teste1.multiplicaPor(5))
console.log(teste1.toString())

console.log(teste2.binaria())
console.log(teste2.diagonalPrincipal())
console.log(teste2.diagonalSecundaria())