// Aula 10 — Operadores em JavaScript
// Execute com: node exercicios.js
// Para testar outros casos, altere os valores abaixo e execute novamente.

console.log("\n01 — Média de duas notas");
const nota1 = 8;
const nota2 = 6;
const media = (nota1 + nota2) / 2;
console.log("Média:", media);

console.log("\n02 — Conta do lanche");
const lanche = 32;
const bebida = 8;
const pessoas = 4;
const total = lanche + bebida;
console.log("Total:", total);
console.log("Cada um paga:", total / pessoas);

console.log("\n03 — Par ou ímpar?");
const numero = 15;
console.log("É par?", numero % 2 === 0);

console.log("\n04 — Minutos em horas");
const minutos = 135;
const restantes = minutos % 60;
const horas = (minutos - restantes) / 60;
console.log(horas, "h e", restantes, "min");

console.log("\n05 — Cofrinho");
let saldo = 50;
const deposito = 30;
const saque = 25;
console.log("Saldo inicial:", saldo);
saldo += deposito;
console.log("Depois do depósito:", saldo);
saldo -= saque;
console.log("Saldo final:", saldo);

console.log("\n06 — Placar do jogo");
let pontos = 0;
const acertos = 7;
pontos += acertos * 10;
console.log("Pontos dos acertos:", pontos);
pontos++;
console.log("Com bônus:", pontos);

console.log("\n07 — Passou de ano?");
const notaProva = 5;
const notaTrabalho = 6.5;
const mediaFinal = (notaProva + notaTrabalho) / 2;
console.log("Média:", mediaFinal);
console.log("Aprovado?", mediaFinal >= 6);

console.log("\n08 — Texto ou número?");
const numeroSete = 7;
const texto = "7";
console.log("numero === 7?", numeroSete === 7);
// A comparação estrita considera o tipo: um valor é número e o outro é texto.
console.log("numero === texto?", numeroSete === texto);
console.log("numero === Number(texto)?", numeroSete === Number(texto));

console.log("\n09 — Número secreto");
const secreto = 42;
const palpite = 30;
console.log("Acertou?", palpite === secreto);
console.log("Palpite é maior?", palpite > secreto);
console.log("Palpite é menor?", palpite < secreto);

console.log("\n10 — Turma do técnico");
const idade = 16;
console.log("Pode entrar na turma?", idade >= 14 && idade <= 17);

console.log("\n11 — Entrada no show");
const idadeShow = 17;
const temAutorizacao = true;
console.log("Pode entrar?", idadeShow >= 18 || temAutorizacao);

console.log("\n12 — Frete grátis");
const valorCompra = 80;
const clienteVip = false;
const freteGratis = valorCompra >= 100 || clienteVip;
console.log("Frete grátis?", freteGratis);
console.log("Vai pagar frete?", !freteGratis);

console.log("\n13 — Calculadora de terminal");
const a = 10;
const b = 4;
console.log(`${a} + ${b} =`, a + b);
console.log(`${a} - ${b} =`, a - b);
console.log(`${a} * ${b} =`, a * b);
console.log(`${a} / ${b} =`, a / b);
console.log(`${a} % ${b} =`, a % b);
console.log(`${a} === ${b}?`, a === b);
console.log(`${a} !== ${b}?`, a !== b);
console.log(`${a} > ${b}?`, a > b);
console.log(`${a} < ${b}?`, a < b);
console.log(`${a} >= ${b}?`, a >= b);
console.log(`${a} <= ${b}?`, a <= b);
console.log("Os dois são pares?", a % 2 === 0 && b % 2 === 0);
