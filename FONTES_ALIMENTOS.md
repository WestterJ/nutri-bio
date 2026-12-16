# Fontes dos valores nutricionais (catálogo do Cardápio e das sugestões)

Valores por 100 g (ou por unidade/porção indicada) em `js/19a-cardapio-motor.js` (`CAT`). Fonte principal: **TACO — Tabela Brasileira de Composição de Alimentos, 4ª ed. revisada e ampliada (NEPA/UNICAMP, 2011)**, Tabela 1. Onde a TACO não traz o alimento, o valor vem de rótulo, receita ou estimativa e está marcado abaixo. A TBCA (USP/FoRC) é consultada pelo site oficial; ela não tem arquivo aberto para importação, então só foi usada para conferência.

## Da TACO (nº da linha na Tabela 1)
| Item do catálogo | TACO | kcal | P | C | G | Observação |
|---|---|---|---|---|---|---|
| Peito de frango grelhado | 410 Frango, peito, sem pele, grelhado | 159 | 32,0 | 0 | 2,5 | por 100 g |
| Patinho grelhado | 377 | 219 | 35,9 | 0 | 7,3 | por 100 g |
| Carne de panela magra | 374 Paleta sem gordura cozida | 194 | 29,7 | 0 | 7,4 | por 100 g |
| Lombo suíno assado | 432 | 210 | 35,7 | 0 | 6,4 | por 100 g |
| Coxa e sobrecoxa sem pele | média de 398 (coxa cozida) e 413 (sobrecoxa assada) | 200 | 28,1 | 0 | 8,9 | por 100 g |
| Atum | 278 Atum, fresco, cru | 118 | 25,7 | 0 | 0,9 | por 100 g |
| Ovo | 488 Ovo inteiro cozido (146/13,3/0,6/9,5 por 100 g) | 73 | 6,7 | 0,3 | 4,8 | por unidade de 50 g |
| Queijo fresco | 461 Queijo minas frescal | 79 | 5,2 | 1,0 | 6,1 | fatia de 30 g |
| Muçarela | 463 | 59 | 4,1 | 0,5 | 4,5 | fatia de 18 g |
| Iogurte desnatado natural | 449 | 70 | 6,5 | 9,9 | 0,5 | pote de 170 g |
| Arroz cozido | 3 Arroz, tipo 1, cozido | 128 | 2,5 | 28,1 | 0,2 | por 100 g |
| Mandioca cozida | 129 | 125 | 0,6 | 30,1 | 0,3 | por 100 g |
| Batata inglesa cozida | 91 | 52 | 1,2 | 11,9 | 0 | por 100 g (antes estava com o valor da batata-doce) |
| Batata-doce cozida | 88 | 77 | 0,6 | 18,4 | 0,1 | por 100 g |
| Milho | 45 Milho verde enlatado, drenado | 98 | 3,2 | 17,1 | 2,4 | por 100 g |
| Pão francês | 53 (300 kcal por 100 g) | 150 | 4,0 | 29,3 | 1,6 | unidade de 50 g |
| Pão integral | 52 Pão de forma integral | 63 | 2,4 | 12,5 | 0,9 | fatia de 25 g |
| Aveia em flocos | 7 | 39 | 1,4 | 6,7 | 0,9 | colher de sopa (10 g) |
| Feijão carioca cozido | 561 | 76 | 4,8 | 13,6 | 0,5 | por 100 g |
| Lentilha cozida | 577 | 93 | 6,3 | 16,3 | 0,5 | por 100 g |
| Banana | 182 Banana prata | 59 | 0,8 | 15,6 | 0,1 | unidade de 60 g |
| Legumes cozidos | média de 109 cenoura, 100 brócolis, 70 abobrinha (cozidos) | 23 | 1,3 | 4,7 | 0,3 | por 100 g |
| Frango desfiado | 410 | 32 | 6,4 | 0 | 0,5 | colher de sopa (20 g) |
| Coxinha | 386 | 255 | 8,6 | 31,1 | 10,6 | unidade de 90 g |
| Pastel frito | 56 | 310 | 8,1 | 35,0 | 16,1 | unidade de 80 g |
| Pão de queijo | 140 | 91 | 1,3 | 8,6 | 6,2 | unidade de 25 g |
| Refrigerante | 480 | 119 | 0 | 30,5 | 0 | lata de 350 mL |

Conferidos e mantidos (já coincidiam com a TACO): azeite (884 kcal por 100 g), açúcar (387 kcal por 100 g), fécula/goma de tapioca (331 kcal por 100 g), alface, tomate e cenoura usados na "salada".

## Sem linha na TACO (valor mantido; fonte indicada)
- **Tilápia grelhada** 128/25/0/2,5 por 100 g: referência internacional (USDA). A TACO não tem tilápia; a TBCA lista valores crus (93 kcal) e grelhados diferentes entre si, então não foram usados.
- **Macarrão cozido** 156/5,4/31/0,8: a TACO só traz o cru (371 kcal por 100 g); valor de cozido derivado e coerente com tabelas brasileiras (≈157 kcal).
- **Grão-de-bico cozido**, **contrafilé**, **carne moída**: valores de referência anteriores (a TACO só tem o cru ou outro corte).
- **Leite desnatado**: as linhas da TACO estão marcadas como "em reavaliação"; valor de rótulo.
- **Industrializados e receitas** (whey, iogurte grego, requeijão light, rap10, peta, panqueca, farelo de aveia, chia, mix funcional, cacau, geleia, pão de forma sem açúcar, almôndega, espetinho, brigadeiro, bolo simples): rótulo/estimativa.

Observação: a TACO traz variação entre amostras; use os números como estimativa (a mesma margem vale para a conta por unidade/porção).
