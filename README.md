# Aula 10 — Respostas escritas sobre operadores

## Exercício 03 — Par ou ímpar?

Com 15, a expressão `numero % 2 === 0` retorna `false`, porque a divisão por 2 deixa resto 1. Com 20, o resto é 0 e o resultado muda para `true`.

## Exercício 07 — Passou de ano?

Com as notas 5 e 6,5, a média é 5,75. A comparação `media >= 6` retorna `false`. Ao trocar a primeira nota por 7, a média sobe para 6,75 e a comparação retorna `true`.

## Exercício 08 — Texto ou número?

| Comparação | Resultado | Motivo |
| --- | --- | --- |
| `7 === 7` | `true` | Os dois valores são o mesmo número. |
| `7 === "7"` | `false` | O operador `===` compara também o tipo. À esquerda há um número e à direita há um texto. |
| `7 === Number("7")` | `true` | A função `Number` converte o texto em número antes da comparação. |

## Exercício 09 — Número secreto

O número secreto é 42. Cada coluna mostra o resultado de comparar o palpite com ele.

| Palpite | Acertou? | É maior? | É menor? |
| --- | --- | --- | --- |
| 30 | `false` | `false` | `true` |
| 42 | `true` | `false` | `false` |
| 50 | `false` | `true` | `false` |

## Exercício 10 — Turma do técnico

O operador `&&` exige que as duas condições sejam verdadeiras. Com 16 anos, a pessoa atende a `idade >= 14` e a `idade <= 17`, então o resultado é `true`. Com 13 anos, a primeira condição falha. Com 18, a segunda falha. Nos dois casos, o resultado é `false`.

## Exercício 11 — Entrada no show

Na regra do exercício, basta atender a uma das condições ligadas por `||`. Aos 17 anos, com autorização, o resultado é `true`. Ao trocar `temAutorizacao` para `false`, o resultado passa a ser `false`, pois a pessoa também está abaixo de 18 anos.

## Pergunta para fixar

**Qual o resultado de `10 % 3`?** O resultado é `1`. O operador `%` devolve o resto da divisão. O 3 cabe três vezes no 10, formando 9, e sobra 1.
