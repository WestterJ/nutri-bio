# Diário Nutricional — histórico de versões

## V69 — 20/12/2026
- Senha nova com no mínimo 8 caracteres (cadastro e troca de senha). Quem já tem senha de 6 continua entrando normalmente.

## V68 — 19/12/2026
- Acessibilidade: seletor de período e campo de busca com nome para leitor de tela; caixas dos filtros maiores (20 px).

## V67 — 19/12/2026
- Configurações > Backup e Arquivos: novo botão "Versões guardadas na nuvem". Mostra as cópias do backup automático com data e contagem (registros, treinos, medidas, bioimpedâncias), a diferença em relação à versão atual e um botão Restaurar.
- Restaurar guarda antes a versão atual ("Antes de uma restauração"), então pode ser desfeito. Os outros aparelhos recebem a versão restaurada pela sincronização normal.

## V66 — 19/12/2026
- Excluir análise da IA pede confirmação na janela do design comum (core/js/dialogs.js), não na caixa do navegador.

## V65 — 19/12/2026
- Relatório e leitura de bioimpedância esperam até 120 s (antes 90 s). Vários relatórios passavam de 90 s e davam erro, embora a IA respondesse.
- PDF vazio (arquivo do Drive ou iCloud que não está baixado no aparelho) agora mostra uma mensagem clara, em vez do erro técnico do Gemini.
- Junto com a função de IA v17: Texto IA e Foto IA usam primeiro o modelo leve, que já respondia quase todas as vezes, e o modelo principal fica de reserva.

## V64 — 17/12/2026
- "Sair" desconecta só este navegador (scope local). Antes, sair derrubava a sessão em todos os aparelhos.
- Trocar a senha continua desconectando todos os aparelhos, por segurança.
- O uso da IA passa a ser registrado pela função no servidor (tabela ai_eventos).

Reúne os antigos arquivos LEIA-ME (mais recente primeiro). Novas versões: acrescentar no topo.

## V63 — valores da TACO no catálogo (16/12/2026)
- O catálogo de alimentos do Cardápio e das sugestões passa a usar os valores da TACO 4ª ed. (NEPA/UNICAMP) para 26 itens (arroz, feijão, ovo, pão, batatas, frango, carnes, queijos etc.). Antes eram valores aproximados.
- Correção importante: batata inglesa cozida estava com os valores da batata-doce (77 → 52 kcal por 100 g).
- Os itens sem linha na TACO (industrializados, receitas, tilápia, macarrão cozido) mantêm o valor anterior; veja FONTES_ALIMENTOS.md com a fonte de cada um.
- Os cálculos de score não mudaram; só mudam as calorias/macros dos itens do plano e das sugestões.

## V62 — base comum (15/12/2026)
- Fonte Inter e cores da família de apps (westterj.github.io/core); menu lateral marinho com o item ativo marcado em dourado; "Novo lançamento" em verde (destaque do Diário).
- Ícones desenhados no menu, na barra inferior e no botão de tema, no lugar dos emojis.
- Tailwind sem CDN: as classes usadas estão em css/tw.css, gerado uma vez (abre mais rápido e funciona offline). Chart.js e Supabase com versão fixa.
- Nenhuma regra de dados, sincronização, IA ou relatório mudou.

## LEIA-ME-V61

```text
V61
- Treinos: nova modalidade de cardio "Escada" (máquina de escada/stairmaster), disponível no lançamento, na edição direta da tabela e nos filtros. Estimativa de kcal com MET 9 (como corrida/esteira), com o seu peso das Metas; você pode corrigir a kcal manualmente (✎).
Sem SQL novo.
```

## LEIA-ME-V60

```text
V60
- Score de hoje (dia em andamento): refeição acima do alvo mas dentro do orçamento de calorias que sobra no dia (meta - já comido - reserva das refeições que faltam) não perde pontos de calorias. O "Por quê?" explica. Dias passados não mudam.
Publique todos os arquivos do zip.
```

## LEIA-ME-V59

```text
V59
- Cartões do topo do Diário cabem em uma linha (telas a partir de 1200 px); textos longos agora aparecem ao passar o mouse (tooltip). Em telas menores: 4 + 3 ou 2 por linha.
Publique todos os arquivos do zip.
```

## LEIA-ME-V58

```text
V58
- "O que melhorar" ganhou "Outros (8 opções)": mais variedade, ordenada por hábito, plano, já comeu nesta refeição e, por último, opções gerais adequadas à refeição. Vem recolhido. A previsão "até ~N" continua considerando só as 3 principais.
Publique todos os arquivos do zip.
```

## LEIA-ME-V57

```text
V57
- Se o app mostrar telas misturadas (ex.: cabeçalho V56 com formulário antigo), era publicação parcial/cache do GitHub Pages. Agora os arquivos são chamados com ?v=V57 e o app se recarrega sozinho se detectar arquivo de outra versão; se persistir, avisa quais arquivos estão desatualizados.
- PUBLIQUE TODOS os arquivos do zip (incluindo js/ e css/ e service-worker.js).
- Cartões do topo do Diário: 4 em cima e 3 de score embaixo, ocupando a largura toda.
- Tabela do Diário mais compacta: fonte menor, Refeição e Observação quebram linha, botões Copiar/Editar/Excluir empilhados; cabe sem rolagem em telas largas.
- "O que melhorar" vem recolhido (como "Por quê?").
```

## LEIA-ME-V56

```text
V56
- "O que melhorar" agora vem recolhido (como o "Por quê?"), com resumo: "3 sugestões · até ~87".
- Sugestões respeitam a refeição: só itens que você já come naquela refeição (histórico de 90 dias) ou que o plano da nutricionista usa nela.
  Feijão, salada e legumes só aparecem em almoço/jantar; não sugere um segundo pão/tapioca.
- Tabela do Diário: em telas largas cabe sem rolagem horizontal e a Observação quebra linha.
IMPORTANTE: publique TODOS os arquivos do zip (V55 e V56 juntos). Se o cabeçalho mostrar uma versão antiga, houve upload parcial.
```

## LEIA-ME-V55

```text
V55 — Contexto do dia + Score do dia + Score da semana

1) Nota da refeição agora considera o dia:
   - Proteína: refeição pequena mas rica em proteína (na proporção da sua meta) não é mais punida.
   - Em dia FECHADO (data passada com café, almoço e jantar lançados), calorias e proteína da refeição pesam 60% a refeição e 40% o total do dia.
     O "Por quê?" mostra a linha "Contexto do dia". Hoje e dias incompletos continuam só com a nota da refeição.
   - Isso também muda levemente as notas do Cardápio (densidade de proteína). Com seu histórico (45 dias): refeições "Fraca" caíram de 26 para 8; média 55 → 59.
2) Dois cartões novos no topo do Diário (independentes do filtro):
   - Score do Dia: último dia fechado (0-100) e, embaixo, "Hoje: em andamento — X% das kcal · Y% da proteína".
   - Score da Semana: média dos dias fechados dos últimos 7 dias (até ontem), "n de 7 dias fechados (parcial se < 4)" e ▲/▼ vs semana anterior.
   Nota do dia = 50% média das refeições + 25% calorias do dia + 25% proteína do dia.
3) Sugestões de melhoria (V54) agora levam o dia em conta quando ele está fechado.

Publicar: substitua os arquivos no GitHub e recarregue 1x. Sem SQL novo.
```

## LEIA-ME-V54

```text
V54 — Sugestões para elevar o score + tabela do Diário

1) No formulário de registro, abaixo de "Por quê?", aparece "O que melhorar": até 3 sugestões simples
   (ex.: "Peito de frango grelhado (120 g)  22 → ~53  [Adicionar]"). Priorizam o que você já come
   ("você come com frequência"), depois o plano da nutricionista ("do plano"). "Adicionar" insere o item no
   campo Alimentos e soma calorias/macros; o score é recalculado. Também sugere trocar fritura por cozido/assado
   e mostra dicas (reduzir porção, trocar doce por fruta). Cada previsão considera só aquele item; "todos juntos" mostra a soma real.
   Os cálculos do score continuam os mesmos da V53.
2) Tabela do Diário no computador: colunas mais compactas e a coluna Ações fica fixa à direita (não corta mais).
3) Nomes do catálogo do Cardápio mais naturais (Peito de frango grelhado, Whey isolado — scoop de 30 g etc.).

Como publicar: substitua os arquivos no GitHub (mesmos caminhos), aguarde o Pages e recarregue 1x (o app limpa o cache sozinho).
Sem SQL novo e sem mudança na Edge Function.
```

## LEIA-ME-V53_1

```text
DIÁRIO NUTRICIONAL — V53.1 (correção sobre a V53)

PROBLEMA: no computador a tabela do Diário ficava cortada à direita (Observação e Ações).
CAUSA: a V53 acrescentou a coluna Score (11 colunas) e a tabela tinha largura mínima de 1300 px, maior que o espaço útil (~1180-1200 px). O excesso virava rolagem horizontal escondida no rodapé da caixa. A coluna Alimentos ficava espremida e a Observação (texto longo da IA) ocupava ~300 px.

CORREÇÕES
- Largura mínima da tabela: 1300 -> 1080 px; células com menos espaço interno; títulos menores.
- Alimentos: largura mínima 220 px. Observação: largura 220 px, altura máxima de ~4 linhas com rolagem interna (continua editável).
- Coluna Ações fixa no lado direito: sempre visível, mesmo com rolagem horizontal (claro e escuro).
- Telas muito largas (>= 1536 px): área principal até 1600 px.
- Celular (até 700 px): sem mudança, continua em cartões.

ARQUIVOS: index.html, css/app.css, js/00-config.js (versão V53.1), js/04-diario.js, LEIA-ME-V53_1.txt
PUBLICAR: suba os 5 arquivos e abra o app duas vezes (o service worker troca o cache sozinho).
NÃO testado: navegador real (só verificação de sintaxe). Se ainda cortar, mande um print.
```

## LEIA-ME-V53

```text
DIÁRIO NUTRICIONAL — V53 (sobre a V52; este pacote inclui também tudo da V46 a V52, então serve a partir da V45)

1. SCORE NO DIÁRIO (mesma conta do Cardápio, 0 a 100)
- Tabela do Diário: nova coluna "Score" (entre Água e Observação). O ponteiro/toque no score mostra os motivos. Sem calorias estimadas ou na "Ceia", aparece "—".
- Formulário da refeição: o "Score da refeição" aparece e se atualiza ao digitar, ao trocar o tipo de refeição e logo depois que o Texto IA ou a Foto IA preenchem as calorias e os macros (inclui o "Por quê?").
- Cartões do topo: novo cartão "Score Médio", calculado sobre as refeições do filtro de período escolhido (só as com calorias estimadas e fora a Ceia). Mostra quantas refeições entraram e quantas ficaram sem score.
- O score não é gravado no registro: é calculado na hora com as suas Metas e o objetivo, então acompanha qualquer mudança nelas.
- Como o score é calculado: calorias (35) + proteína (30) + qualidade (20) + semelhança com o plano da nutricionista (15), comparando a refeição com a parcela da meta diária daquele tipo de refeição (café, almoço, lanche da tarde, jantar; segue as refeições ligadas no Cardápio).

2. TEXTO IA / FOTO IA: ERRO (diagnóstico pelos logs de ia_logs e da Edge Function)
- Causa: alta demanda no Google. A mensagem real é "This model is currently experiencing high demand" (HTTP 503 do Gemini, que a função devolve como 502). Desde 21/11 o modelo principal falha e a função cai no modelo reserva; desde 23/11 o reserva também respondeu "alta demanda" em quase todas as tentativas. Não é erro do app nem da sua conta.
- Correção no app (V53): em Texto IA e Foto IA, se o Gemini devolver 500/502/503/504 o app tenta sozinho de novo (até 3 tentativas, com pausa de 2 e 4 s) e avisa "Tentando de novo (2/3)…". Erros de permissão (403), limite diário (429) e cancelamento não são repetidos. Quando todas falham, o log registra "(após 3 tentativas)".
- Se continuar falhando por muito tempo, vale ver se o modelo configurado ainda está disponível (secrets GEMINI_MODEL e GEMINI_MODEL_FALLBACK) ou configurar um terceiro modelo reserva. Não alterei a Edge Function nesta versão.

3. CARDÁPIO: EDITAR E TROCAR "NÃO FUNCIONAM"
- Não consegui reproduzir: varri 56 aberturas de Editar e Trocar em um navegador simulado (inclusive com histórico com dados estranhos) e nenhuma falhou. Os seus dados salvos no Supabase estão íntegros, e o "Travar" funcionou no seu plano.
- Hipótese mais provável: arquivos de versões diferentes no celular (página antiga com código novo, por cache do navegador/PWA). Nesse caso os botões que abrem janelas falham em silêncio e os outros continuam funcionando.
- Proteções novas: (a) o app compara a versão da página com a do código; se forem diferentes, limpa o cache do app e recarrega uma vez, e se persistir mostra um aviso explicando; (b) o service worker passou a ignorar o cache HTTP do navegador ao instalar e ao buscar arquivos; (c) qualquer erro nos botões do Cardápio agora aparece em um aviso na tela (antes ficava invisível).
- Se depois de atualizar o Editar/Trocar ainda não abrirem, me mande o texto do aviso que aparecer.

4. ESTIMATIVAS FALTANTES (feito direto no Supabase, fora do app)
- Havia 5 refeições sem calorias (23 e 24/11, lançadas quando o Texto IA estava falhando). Calculei cada uma pelos alimentos descritos e gravei calorias, proteínas, carboidratos e gorduras só nesses 5 registros; acrescentei na Observação "Calorias e macros estimados por Claude direto na base (24/11)". Os demais registros não foram alterados e hoje não resta nenhuma refeição com descrição e sem estimativa.
- Valores gravados (kcal / P / C / G): 23/11 almoço 345/35/26/10; 23/11 jantar 305/30/27/8; 24/11 almoço 520/38/35/25; 24/11 café 424/31/42/17; 24/11 lanche da tarde 497/26/70/14.
- São estimativas por porções caseiras (como o Texto IA faz); confira e ajuste se pesou os alimentos. Duas observações antigas (cópias de refeições anteriores) continuam com o texto da IA da refeição original.

ARQUIVOS (V46 a V53)
index.html, service-worker.js, css/app.css, js/00-config.js, js/01-utils.js, js/02a-merge.js, js/03-nuvem.js, js/04-diario.js, js/05-ia-refeicao.js, js/06-medidas.js, js/07-bio.js,
js/13-sync-supabase.js, js/14-treinos.js, js/15-navegacao.js, js/17-tema.js, js/18-usuarios.js, js/19a-cardapio-motor.js, js/19b-cardapio-ui.js, js/19c-score-diario.js (novo), js/99-main.js, icons/*,
SQL_USUARIOS_IA_V49.sql, SQL_ACESSO_IA_V50.sql, superbase-functions/dynamic-service/index.ts, ARQUITETURA.md, LEIA-ME-V46..V53.txt.

COMO PUBLICAR: suba TODOS os arquivos do zip (principalmente index.html e js/). Abra o app duas vezes. Se aparecer o aviso de versões diferentes, limpe os dados do site e entre de novo.

COMO TESTAR
1. Diário: veja a coluna Score e o cartão "Score Médio"; troque o filtro de período e a média muda.
2. Nova refeição: digite os macros e veja o score mudar; use o Texto IA e veja o score aparecer logo após a estimativa.
3. Texto IA com o Gemini instável: deve aparecer "Tentando de novo (2/3)…" antes de desistir.
4. Cardápio: Trocar e Editar abrem as janelas.

COMO FOI TESTADO
- Motor: 56 verificações (inclui o score de registro: sem calorias e Ceia => sem score; refeição boa x ruim; mesmo resultado do Cardápio).
- Tela (navegador simulado, 320 e 390 px, CSS de aproximação por falta do Tailwind no ambiente): coluna e cartão de score, filtros, formulário ao vivo, nova tentativa da IA (502,502,200 ok após 3; 503,200 ok após 2; 502x3 falha após 3; 403 sem repetir), versão misturada (recarrega uma vez e depois avisa), regressão do Cardápio e varredura de 56 aberturas.
- NÃO testado: celular real, nem o Texto IA real com o Gemini em alta demanda.
```

## LEIA-ME-V52

```text
DIÁRIO NUTRICIONAL — V52 (sobre a V51; este pacote inclui também tudo da V46 a V51, então serve a partir da V45)

AJUSTES NO CARDÁPIO DA SEMANA

1. PRÉ-TREINO PODE SER DESMARCADO
- Em Ajustes, a linha "Pré-Treino" agora tem caixa de marcar. Desmarcada, o cardápio não inclui pré-treino em nenhum dia.
- Os botões de dias da semana continuam marcando/desmarcando os dias de treino (inclusive todos); o pré-treino de 18h só entra nos dias marcados.
- Em qualquer refeição do cardápio há o botão "Remover refeição" (vem com "Desfazer"). A remoção vale só para aquele dia e continua valendo se você gerar de novo a mesma semana.
- No fim de cada dia, "+ Adicionar refeição neste dia" põe de volta (ou acrescenta) uma refeição que não está no dia; a adicionada fica travada.
- Ao remover ou adicionar, os alvos de calorias e proteína de cada refeição do dia são redistribuídos e os scores recalculados.

2. EDITAR: ITENS E QUANTIDADES PADRONIZADOS (calcula sozinho)
Resposta à dúvida: ao editar, o SCORE já era recalculado na hora, mas as CALORIAS E MACROS não, porque eram digitados à mão (o texto dos alimentos não gera números).
Agora a edição tem dois modos:
- Itens e quantidades (padrão para as refeições do plano): cada refeição vira uma lista de alimentos com quantidade (g, mL, unidade, colher, fatia...).
  Mude a quantidade, adicione ou remova itens e o total de kcal, proteína, carboidrato e gordura e o score são recalculados a cada toque.
  O texto da refeição é gerado a partir dos itens (ex.: "Ovo (2 un) + Arroz cozido (100 g)").
- Manual: como antes, você digita o texto e os valores. Há um aviso na tela de que os números NÃO mudam sozinhos neste modo.
  Ao alternar de Itens para Manual, os valores atuais são copiados para você ajustar.
- O catálogo tem 60 alimentos padronizados, em grupos: carnes, peixes e ovos; laticínios e whey; carboidratos; leguminosas; frutas e vegetais; gorduras, sementes e extras;
  e "Outros (vida real)" (coxinha, pastel, pão de queijo, brigadeiro, bolo, refrigerante) para registrar o que fugiu do plano.
  Valores aproximados por porção (estilo tabela TACO). Todas as opções do plano da nutricionista agora são montadas com esse mesmo catálogo, então o que aparece na lista é exatamente o que é somado.
- Refeições que vieram do seu histórico (texto livre) não têm itens: abrem no modo Manual. Quem quiser pode trocar para "Itens e quantidades" e montar do zero.
- Salvar uma edição trava a refeição (para não mudar ao gerar de novo), como antes.

ARQUIVOS (V46 a V52)
index.html, service-worker.js, css/app.css, js/00-config.js, js/01-utils.js, js/02a-merge.js, js/03-nuvem.js, js/04-diario.js, js/05-ia-refeicao.js, js/06-medidas.js, js/07-bio.js,
js/13-sync-supabase.js, js/14-treinos.js, js/15-navegacao.js, js/17-tema.js, js/18-usuarios.js, js/19a-cardapio-motor.js, js/19b-cardapio-ui.js, js/99-main.js, icons/*,
SQL_USUARIOS_IA_V49.sql, SQL_ACESSO_IA_V50.sql, superbase-functions/dynamic-service/index.ts, ARQUITETURA.md, LEIA-ME-V46..V52.txt.
Banco e Edge Function: nenhuma mudança.

COMO TESTAR
1. Cardápio > Ajustes: desmarque "Pré-Treino" e gere: nenhum dia tem pré-treino. Marque de novo e gere: volta nos dias de treino.
2. Em um dia com pré-treino: "Remover refeição" > Desfazer. Remova de novo e gere outra vez: continua sem ele naquele dia.
3. "+ Adicionar refeição neste dia" > escolha "Pré-Treino" > toque em uma opção.
4. Editar uma refeição do plano: dobre a quantidade de um item, adicione "Ovo", remova outro e veja o total e o score mudarem. Troque para Manual e confira que os números ficam como estavam.
5. Salve, registre no Diário e confira os valores lançados.

COMO FOI TESTADO
- Motor: 50 verificações (inclui: todo candidato do plano tem itens que somam exatamente os macros; nenhum alimento do catálogo quebrado; pré-treino desligado; remoção mantida ao gerar de novo; refeição adicionada mantida).
- Tela (navegador simulado, 320 e 390 px, com CSS de aproximação porque o Tailwind não estava disponível no ambiente): chips ligando/desligando, caixa do pré-treino, remover com desfazer,
  remoção persistente, adicionar refeição, edição por itens (dobrar, adicionar, remover, somar), modo manual sem recálculo automático, salvar com soma igual aos itens, sem erros de script e sem rolagem lateral.
- NÃO testado: celular real (aparência final e teclado numérico) nem sincronização desse bloco com a nuvem.
```

## LEIA-ME-V51

```text
DIÁRIO NUTRICIONAL — V51 (sobre a V50; este pacote inclui também tudo da V46 a V50, então serve a partir da V45)

NOVO: ABA "CARDÁPIO" (🗓️) — CARDÁPIO DA SEMANA COM SCORE POR REFEIÇÃO
Toque em "Gerar cardápio da semana" e o app monta 7 dias de refeições, na hora, sem IA e sem internet (não gasta tokens nem sofre timeout).

DE ONDE VÊM AS SUGESTÕES
1. Plano da nutricionista (12/12/2025): todas as opções do cardápio (café opções 1 a 3, lanche da manhã, almoço, lanche da tarde, pré-treino das 18h,
   jantar opções 1 a 5). As calorias e macros dessas opções são ESTIMATIVAS por ingrediente e porção (tabela aproximada, estilo TACO), não valores da nutricionista.
2. Seu histórico: refeições dos últimos 120 dias do Diário (as que você registra mais ganham preferência). Entram só as com calorias informadas.
3. Seu objetivo e metas: calorias e proteína do dia vêm das Metas; o objetivo (ganho, perda, manutenção, recomposição) muda a tolerância de calorias.
   Padrão = objetivo cadastrado em Metas; dá para trocar em "Ajustes".

REGRAS APLICADAS (vindas do plano)
- Carne vermelha no máximo 2 vezes por semana; frituras são evitadas; nenhuma refeição repete mais de 2 vezes na semana.
- Pré-treino às 18h somente nos dias de treino (sugeridos pelos seus treinos das últimas 8 semanas; você marca os dias em "Ajustes").
- Refeições do dia: café, almoço, lanche da tarde e jantar (as que você mais registra). O lanche da manhã fica desligado por padrão (ligue em "Ajustes").
- Horários: padrão 07:00, 12:30, 15:30, 20:00 (assumidos por mim) e 18:00 no pré-treino (do plano). Todos editáveis, por refeição ou em "Ajustes".

SCORE (0 a 100) POR REFEIÇÃO, mais o score do dia e o da semana
Calorias (35) + Proteína (30) + Qualidade (20) + Semelhança com o plano (15).
- Calorias e proteína são comparadas com a parcela da meta diária daquela refeição (café 22%, almoço 30%, jantar 22%...).
- Qualidade perde pontos com fritura/salgado (−10), ultraprocessado (−6), doce/açúcar (−6) e gordura acima de 45% das calorias (−4); ganha com vegetais e fruta.
- Faixas: 80+ Ótima, 60 a 79 Boa, 40 a 59 Regular, abaixo de 40 Fraca. O botão "Por que ...?" de cada refeição mostra a conta e os motivos.
- O score do dia = média das refeições (50%) + calorias do dia (25%) + proteína do dia (25%).
O score é um guia de apoio do app. Não substitui a orientação da nutricionista.

O QUE VOCÊ PODE FAZER EM CADA REFEIÇÃO
- Trocar: lista as 8 melhores alternativas para aquela refeição (com score); "Outras opções" embaralha.
- Editar: muda alimentos, horário e macros; o score é recalculado na hora. Refeição editada fica travada.
- Travar: ao gerar de novo a mesma semana, as refeições travadas ou editadas são mantidas e o resto é refeito.
- Registrar: cria o lançamento no Diário (data da refeição, tipo da refeição e macros). Se a data for futura, pede confirmação.
O cardápio e os ajustes ficam em state.cardapio e sincronizam com a nuvem como o resto do app.

PONTOS PARA VOCÊ DECIDIR / CONFERIR
- OBJETIVO: o plano da nutricionista é de emagrecimento com preservação de massa; nas suas Metas o objetivo está como "Ganho". O módulo usa o das Metas e avisa na tela.
  Troque em "Ajustes" (ou em Metas) para o que valer agora.
- IDADE DO PLANO: o plano é de 12/12/2025. Se você tiver um mais novo, me envie que atualizo o catálogo.
- RESTRIÇÕES DE GASTRITE/REFLUXO: as páginas de orientações do PDF NÃO foram usadas como filtro rígido (o próprio cardápio traz itens como café, cacau e tomate
  que essas páginas listam para evitar). Se quiser, posso transformar essa lista em um filtro opcional.
- Calorias das opções do plano são estimativas; ajuste em "Editar" se pesar os alimentos.

ARQUIVOS (V46 a V51)
index.html, service-worker.js, css/app.css, js/00-config.js, js/01-utils.js, js/02a-merge.js, js/03-nuvem.js, js/04-diario.js, js/05-ia-refeicao.js, js/06-medidas.js,
js/07-bio.js, js/13-sync-supabase.js, js/14-treinos.js, js/15-navegacao.js, js/17-tema.js, js/18-usuarios.js, js/19a-cardapio-motor.js (novo), js/19b-cardapio-ui.js (novo),
js/99-main.js, icons/*, SQL_USUARIOS_IA_V49.sql, SQL_ACESSO_IA_V50.sql, superbase-functions/dynamic-service/index.ts, ARQUITETURA.md, LEIA-ME-V46..V51.txt.
Banco e Edge Function: nenhuma mudança na V51 (o módulo não usa IA).

COMO TESTAR
1. Menu > Cardápio > "Gerar cardápio da semana": aparecem 7 dias com 4 refeições (5 nos dias de treino), score em cada uma e o resumo da semana.
2. Em uma refeição: Trocar (escolha a 3ª opção), Editar (ponha uma refeição ruim e veja o score cair), Travar, Registrar (confira no Diário).
3. Gere de novo: as travadas/editadas continuam. Em "Ajustes", ligue o lanche da manhã e escolha "Próxima semana".
4. No celular: sem rolagem lateral; botões de 44 px.

COMO FOI TESTADO
- Motor (sem tela): 39 verificações automáticas (catálogo, regras de fritura/doce/vermelha, pontuação, 25 sementes sem violar "carne vermelha ≤ 2" e calorias do dia entre 70% e 135%
  da meta, preservação de refeições travadas, imutabilidade dos registros).
- Tela: navegador simulado, nas larguras 320 e 390 px, com histórico de exemplo: gerar, trocar, editar (score recalculado), travar, registrar, regerar mantendo as travadas,
  próxima semana, lanche da manhã, pré-treino só nos dias de treino, gravação local, sem erros de script e sem rolagem lateral.
- LIMITES: nesta rodada o CSS do Tailwind não estava disponível no ambiente de teste, então a aparência foi checada com um CSS de aproximação (estrutura e larguras, não as cores finais).
  Não testei em celular real, nem com o seu histórico completo (276 textos distintos) nem a sincronização do novo bloco com a nuvem. Vale conferir a aparência no celular.
```

## LEIA-ME-V50

```text
DIÁRIO NUTRICIONAL — V50 (sobre a V49; este pacote inclui também tudo da V46 a V49, então serve a partir da V45)

O QUE MUDOU: O ADMINISTRADOR LIBERA OU BLOQUEIA A IA POR USUÁRIO
- Na aba Usuários, cada conta (menos a do administrador) tem a opção "Sem IA" / "IA liberada". O resumo mostra "N com IA liberada".
- Quem não tem IA liberada não vê os recursos de IA: Texto IA e Foto IA (lançamento de refeição), leitura de PDF de bioimpedância
  ("Ler com IA") e a "Análise de IA da alimentação" do Relatório.
- O servidor também barra: a Edge Function dynamic-service consulta nutri_can_use_ai() e responde 403 "IA não liberada para esta conta"
  (isso vale só para os modos do Diário; "edital" e "agenda" são de outros apps e não são afetados). Esconder o botão sozinho não
  impediria quem chamasse a função diretamente; a barreira real é a da função.
- O administrador sempre tem IA. Contas novas entram SEM IA até você liberar.

ORDEM PARA PUBLICAR (importante)
1. Supabase > SQL Editor: rode SQL_ACESSO_IA_V50.sql UMA vez (exige o SQL_USUARIOS_IA_V49.sql já aplicado).
   Ele libera a IA de TODAS as contas que já existem (para nada mudar para elas) e passa a barrar as novas.
   Depois, em Usuários, bloqueie quem você quiser.
2. Faça o deploy da Edge Function atualizada: superbase-functions/dynamic-service/index.ts (novo bloco "V50: permissão de IA do Diário").
   Sem este passo, a IA continua funcionando para todos (o navegador esconde os botões, mas o servidor não barra).
3. Suba os demais arquivos para o GitHub, abra o app 2 vezes e confira "V50".
Se publicar o app antes do SQL: tudo continua como antes (a IA fica liberada para todos e a tela Usuários só mostra o consumo).

COMPORTAMENTOS A SABER
- Quem perde a IA vê os botões sumirem ao reabrir o app ou ao voltar para ele (a permissão é consultada nesses momentos, no máx. a cada 30 s).
- Sem internet, o app usa a última permissão conhecida desta conta; se nunca houve resposta, a IA fica oculta.
- Se a verificação de permissão falhar por erro do banco, a função responde 503 em vez de liberar.
- Se a função do banco ainda não existir (SQL V50 não rodado), a Edge Function mantém o comportamento antigo (libera).

ARQUIVOS (V46 a V50)
index.html, service-worker.js, css/app.css, js/00-config.js, js/01-utils.js, js/02a-merge.js, js/03-nuvem.js, js/04-diario.js,
js/05-ia-refeicao.js, js/06-medidas.js, js/07-bio.js, js/13-sync-supabase.js, js/14-treinos.js, js/15-navegacao.js, js/17-tema.js,
js/18-usuarios.js, js/99-main.js, icons/*, SQL_USUARIOS_IA_V49.sql, SQL_ACESSO_IA_V50.sql (novo),
superbase-functions/dynamic-service/index.ts (alterado), ARQUITETURA.md, LEIA-ME-V46..V50.txt.

COMO TESTAR
1. Como administrador, em Usuários, ponha uma conta de teste em "Sem IA". Entre com ela (ou espere ela voltar ao app): os botões de IA
   somem. Tente usar a IA por outro caminho: a função responde 403.
2. Volte para "IA liberada": após reabrir o app (ou em até 30 s ao voltar a ele) os botões reaparecem.
3. Conta nova: entra sem IA. A sua (administrador) sempre tem.
4. Confirme que o Planejador de Estudos e o Planner Escolar continuam usando a IA normalmente (não devem ser afetados).

COMO FOI TESTADO
Navegador simulado com Supabase falso: administrador, usuário com IA, usuário sem IA (botões ocultos e chamada bloqueada no navegador com
403), SQL V50 ausente (IA liberada como antes), sem rede (usa a última permissão), troca de permissão pela tela (chama nutri_set_ai com o
usuário certo e recarrega), sem rolagem lateral, e regressão de V46 a V49. A sintaxe da Edge Function foi verificada, mas ela NÃO foi executada.
NÃO TESTADO: o SQL no Supabase real, o deploy e o comportamento da função com a permissão real.

CORREÇÃO IMPORTANTE (20/11) — SOBRE A EDGE FUNCTION
A versão anterior deste pacote trazia um index.ts baseado em uma cópia antiga da função. A que está no ar no Supabase (v12/v13) é mais nova:
tem o modo "nota" (Lista de Compras) e o modelo reserva. O index.ts deste pacote agora é a v13 + o bloco de permissão da V50, e já protege
"nota", "edital" e "agenda" (não passam pela permissão do Diário). Implante este arquivo só junto com o SQL_ACESSO_IA_V50.sql.
A v13 já está no ar (sem o bloco da V50): ela limita o raciocínio do modo "relatorio" (1.024 tokens) para a análise do relatório não estourar o tempo.
```

## LEIA-ME-V49

```text
DIÁRIO NUTRICIONAL — V49 (sobre a V48; este pacote inclui também tudo da V46 a V48, então serve a partir da V45)

O QUE MUDOU
1. Diário: o filtro de período agora abre em "Últimos 30 dias" (hoje e os 29 dias anteriores). Nova opção na lista;
   "Ano Atual", "Mês Atual" etc. continuam disponíveis.
2. Relatório: o período abre em "Últimos 90 dias" (antes: "Todo o Período", que continua na lista).
3. Nova aba "Usuários" (👥), só para o administrador (some do menu para as demais contas):
   - Resumo do período (7, 30, 90 dias ou todo o histórico): chamadas de IA, falhas, tokens aproximados (entrada, saída, total).
   - Por usuário: chamadas, falhas e tokens de cada conta (inclui quem nunca usou IA), com cadastro e último acesso.
   - Por tipo de uso (refeição por texto, refeição por foto, bioimpedância, análise do relatório) e por modelo.
   - Últimas 50 chamadas, com situação (OK, erro, timeout, cancelado).
4. Registro de tokens: a partir da V49 cada chamada de IA grava os tokens que o Gemini informou (entrada, saída, total) em ia_logs.
   Se a coluna ainda não existir (SQL não rodado), o app grava o log como antes, sem tokens, e não quebra.

ORDEM PARA PUBLICAR (importante)
1. Supabase > SQL Editor (projeto "Nutri e concursos"): rode SQL_USUARIOS_IA_V49.sql UMA vez (exige o SQL_IA_LOGS.sql da V42 já aplicado).
   Ele cria 3 colunas de tokens em ia_logs, a tabela nutri_app_admins e as funções nutri_*.
   ATENÇÃO: o administrador padrão é o e-mail westter@gmail.com (o mesmo do app de estudos). Se o seu for outro, troque o e-mail no SQL
   antes de rodar. Depois da conferência (consulta comentada no fim do arquivo) o e-mail deve aparecer.
2. Suba os arquivos do pacote para o GitHub, abra o app 2 vezes e confira "V49" (menu, no celular; cabeçalho, no computador).
Se publicar antes de rodar o SQL: tudo funciona, mas a aba Usuários não aparece (ninguém é administrador ainda) e os tokens não são gravados.

SOBRE OS TOKENS
- Chamadas feitas a partir da V49 têm tokens reais (os informados pelo Gemini; o "pensamento" do modelo entra na saída).
- Chamadas anteriores não têm tokens: a tela ESTIMA só a entrada (foto ≈ 1.300 tokens; texto ≈ tamanho do pedido ÷ 4) e a saída delas
  conta 0. Valores estimados aparecem com "*". Chamadas que falharam contam 0.
- O registro é feito pelo navegador de quem usa o app (um usuário mal-intencionado poderia deixar de registrar). Para uma contagem à prova
  de adulteração, grave também dentro da Edge Function dynamic-service (não alterada nesta versão).
- Esta tela só LÊ: não libera nem bloqueia IA por usuário (isso existe no app de estudos; posso fazer aqui se quiser).

SINCRONIZAÇÃO COM A NUVEM (resposta à dúvida)
- Envio: cerca de 1,2 segundo depois de cada alteração (várias alterações seguidas viram um único envio). Também há "Sincronizar agora".
- Recebimento: ao voltar para o app (abrir a aba, voltar do segundo plano) e a cada 45 segundos enquanto o app está aberto e visível.
  Com o app em segundo plano ou fechado não sincroniza; ao reabrir, sincroniza na hora.
- Se este aparelho tem alterações ainda não enviadas, ele não baixa nada por cima: no envio, a V48 mescla com o que está na nuvem.

ARQUIVOS (V46 a V49)
index.html, service-worker.js, css/app.css, js/00-config.js, js/01-utils.js, js/02a-merge.js, js/03-nuvem.js, js/04-diario.js,
js/05-ia-refeicao.js, js/06-medidas.js, js/07-bio.js, js/13-sync-supabase.js, js/14-treinos.js, js/15-navegacao.js, js/17-tema.js,
js/18-usuarios.js (novo), js/99-main.js, icons/*, SQL_USUARIOS_IA_V49.sql (novo), ARQUITETURA.md, LEIA-ME-V46..V49.txt.

COMO TESTAR
1. Diário abre mostrando só os últimos 30 dias; Relatório abre em 90 dias; escolher outro período funciona.
2. Entre como administrador: aparece "Usuários" no menu (no celular, em "Mais"). Com outra conta ela não aparece.
3. Faça uma Texto IA no lançamento de uma refeição e uma análise no Relatório; em Usuários > Atualizar, as chamadas e os tokens
   aparecem (sem "*" nas novas).
4. No celular, a tela não deve rolar para os lados.

COMO FOI TESTADO
Navegador simulado (390 e 1024 px) com Supabase falso: filtros padrão (registros de hoje, 29 e 30 dias atrás, 45 e 100 dias atrás:
só os dois primeiros no Diário), aba oculta antes do login e para não administrador, números e textos da tela, escape de HTML, log com
tokens extraídos da resposta (1.200 entrada + 250 saída + 50 pensamento = 1.500 total), log sem coluna de tokens (grava sem tokens, sem desligar o log),
sem rolagem lateral, e regressão da V48 (mesclagem). NÃO TESTADO: Supabase real (o SQL em si, as permissões), tokens reais do Gemini.
```

## LEIA-ME-V48

```text
DIÁRIO NUTRICIONAL — V48 (sobre a V47.2; este pacote inclui também tudo da V46 e da V47.x, então serve a partir da V45)

O QUE MUDOU: SINCRONIZAÇÃO COM MESCLAGEM POR REGISTRO
Antes: se a nuvem tinha sido alterada em outro aparelho, o app mostrava uma janela "Baixar da nuvem (perde o que não foi
enviado) ou Enviar (sobrescreve a nuvem)". Qualquer das duas escolhas podia perder dados.
Agora: o app mescla sozinho, registro por registro (refeições, medidas, bioimpedância, treinos, favoritos e metas).
Ele guarda uma "base" = cópia dos dados na última sincronização bem-sucedida e compara três versões
(base × este aparelho × nuvem):
- Registro novo em um dos lados: entra no resultado.
- Registro editado só em um lado: vale a edição.
- Registro excluído em um lado e não mexido no outro: continua excluído (a exclusão se propaga, sem precisar de marcadores).
- Registro editado nos dois aparelhos (mesmo registro): vale a versão DESTE aparelho (o que está sendo enviado) e o aviso
  informa quantos foram assim. Se um lado editou o que o outro excluiu, o registro é mantido.
- Metas: decididas campo a campo.
Depois de mesclar, o resultado é enviado à nuvem automaticamente (até 3 tentativas seguidas; se mesmo assim houver
conflito, aparece a janela antiga como último recurso).
Também no login: se este aparelho tinha alterações pendentes, agora elas são mescladas com a nuvem (antes só havia um aviso).
Aviso na tela: "Nuvem atualizada em outro aparelho. Dados mesclados: 1 novo(s) da nuvem, 2 exclusão(ões) da nuvem, ...".

SEGURANÇA
- Antes de cada mesclagem, o app guarda neste aparelho uma cópia do que existia (local + nuvem), só a última
  (chave "<usuario>_pre_merge" do armazenamento local). Ainda não existe botão para restaurá-la; serve para recuperação manual.
- Na primeira vez após atualizar não existe base: nesse caso a mesclagem une os dois lados e NADA é apagado; as exclusões
  só passam a se propagar depois da primeira sincronização completa (a base é gravada ao sincronizar).
- O armazenamento local do aparelho guarda agora uma cópia extra dos dados (a base). Com milhares de registros ainda é pouco.

ARQUIVOS (V46 a V48)
index.html, service-worker.js, css/app.css, js/00-config.js, js/01-utils.js, js/02a-merge.js (novo), js/03-nuvem.js,
js/04-diario.js, js/06-medidas.js, js/07-bio.js, js/13-sync-supabase.js, js/14-treinos.js, js/15-navegacao.js, js/17-tema.js,
js/99-main.js, icons/*, ARQUITETURA.md, LEIA-ME-V46.txt, LEIA-ME-V47.txt, LEIA-ME-V48.txt.
Banco (Supabase): nenhuma mudança. Mesma tabela diary_data, mesmo formato de dados.

COMO TESTAR (use dois aparelhos ou computador + celular, mesma conta)
1. Atualize os dois (abra o app 2 vezes) e deixe sincronizar uma vez em cada um.
2. Sem sincronizar um deles (modo avião), no aparelho A exclua uma refeição e crie outra; no B edite outra refeição e crie uma nova.
3. Reconecte e sincronize A depois B. Nos dois devem aparecer: a exclusão do A, a refeição nova do A, a edição do B e a
   refeição nova do B. O aviso de mesclagem deve aparecer no segundo aparelho a sincronizar.
4. Edite a MESMA refeição nos dois: no segundo aparelho a sincronizar vale a edição dele, e o aviso conta 1 alterado nos dois.
5. Confira que "Desfazer" de exclusões (V46) continua funcionando e propaga a exclusão corretamente.

COMO FOI TESTADO
- Lógica de mesclagem: 11 casos automatizados (novos, edições, exclusões, conflito, sem base, metas, favoritos, restaurar padrão).
- Dois aparelhos simulados contra um Supabase falso em memória: exclusão + inclusão num lado, edição + inclusão + exclusão no
  outro, ambos convergiram para o mesmo resultado esperado, e o conflito no mesmo registro manteve a versão do aparelho que
  enviou e gravou a cópia pré-mesclagem.
NÃO TESTADO: Supabase real (RLS, rede instável, latência), login com alterações pendentes em aparelho real, aparelhos reais.

AINDA NÃO FEITO: tela para restaurar a cópia pré-mesclagem; escolher a versão em conflitos (hoje vale a deste aparelho).
```

## LEIA-ME-V47

```text
DIÁRIO NUTRICIONAL — V47 (sobre a V46; este pacote inclui também tudo da V46, então serve a partir da V45)

O QUE MUDOU NA V47 (celular, até 900 px; as tabelas viram cartões até 700 px)
1. Tabelas viram cartões no celular: Diário, Bioimpedância e Treinos. Cada campo mostra o nome da coluna; as células
   continuam editáveis ao toque; Copiar/Editar/Excluir ficam em botões de 44 px na base do cartão. No computador
   (acima de 700 px) continua a tabela de sempre.
2. Barra inferior (até 900 px): Diário, Treinos, Lançar (centro, amarelo), Relatório e Mais (abre o menu completo).
   Substitui o botão flutuante ＋ no celular. A aba atual fica destacada.
3. Margens de segurança: viewport-fit=cover; o cabeçalho e a barra inferior respeitam o entalhe e a barra de gestos.
   A página ganha espaço no fim para a barra não cobrir o último cartão.
4. Alvos de toque de 44 px: botão do menu, itens da barra inferior e botões dos cartões.
5. Cabeçalho: o indicador de nuvem não é mais espremido (mostra "02/11 21:04" inteiro); o título é que encolhe.
6. Campos e seletores dentro dos cartões ocupam a largura da célula (sem seta de seleção invadindo o campo ao lado).

ARQUIVOS (V46 + V47)
index.html, service-worker.js, css/app.css, js/00-config.js (novo), js/01-utils.js, js/03-nuvem.js, js/04-diario.js,
js/06-medidas.js, js/07-bio.js, js/14-treinos.js, js/15-navegacao.js, js/99-main.js,
icons/icon-192.png, icons/icon-512.png, icons/apple-touch-icon.png (novo), ARQUITETURA.md, LEIA-ME-V46.txt, LEIA-ME-V47.txt.
O manifest.webmanifest não foi alterado (não veio no zip).

COMO PUBLICAR: copie para as mesmas pastas mantendo os caminhos. O cache do service worker vira diario-nutricional-v47.

COMO TESTAR (celular, ou DevTools em 320, 360, 390 e 412 px; e uma tela de computador)
- Nenhuma aba rola para os lados; Diário, Bioimpedância e Treinos aparecem como cartões.
- Barra inferior: cada atalho abre a aba certa; Lançar abre o formulário; Mais abre o menu lateral.
- Editar um valor direto no cartão salva (como na tabela). Desfazer exclusão continua funcionando (V46).
- No computador: tabelas normais, sem barra inferior, menu lateral como antes.
- Modo escuro: rótulos dos cartões legíveis.

AINDA NÃO FEITO: V48 — sincronização com mesclagem por registro e marcadores de exclusão.

V47.1 — CORREÇÕES (pedidas após o teste no celular)
1. Menu lateral no celular: "Configurações" e o botão do rodapé voltaram a aparecer. A gaveta usava 100vh, que no Chrome do
   Android é maior que a tela visível (barra de endereço), e cortava o fim do menu. Agora usa 100dvh, rola se precisar e
   respeita a barra de gestos.
2. O botão "Recolher menu" (que só existia no computador) agora aparece no celular como "Fechar menu" e fecha a gaveta.
3. Ícone da página: o quadrado branco com o prato foi trocado pelo ícone novo (fundo azul, folha e pulso brancos) no
   cabeçalho (inclusive no celular, onde antes ficava escondido) e na tela de login. Foi adicionado o favicon da aba
   (icons/icon-192.png).
4. Cor da barra do navegador: o tema escondia o azul e forçava verde-azulado (#0f766e). Agora a barra fica azul #003a70.
5. No celular o título mostra só "Diário Nutricional" (o complemento "& Bioimpedância" aparece a partir de 640 px), para caber
   o ícone sem cortar o texto.
Versão: V47.1 (o cache do service worker passa a diario-nutricional-v47.1; abra o app 2 vezes para atualizar).
Arquivos novos nesta correção: index.html, css/app.css, js/00-config.js, js/15-navegacao.js, js/17-tema.js.

V47.2 — A versão do app agora aparece no rodapé do menu lateral do celular ("Versão V47.2", abaixo de "Fechar menu").
No computador continua no cabeçalho. Arquivos novos: index.html, css/app.css, js/00-config.js, js/99-main.js.
O cache do service worker passa a diario-nutricional-v47.2 (abra o app duas vezes para atualizar).
```

## LEIA-ME-V46

```text
DIÁRIO NUTRICIONAL — V46 (sobre a V45)

O QUE MUDOU
1. Rolagem horizontal no celular corrigida. Causa: o indicador de nuvem do cabeçalho (V45) não encolhia.
   Agora ele tem largura máxima no celular, a data é curta (dd/mm hh:mm), o logotipo e a linha "Versão" ficam
   escondidos abaixo de 640 px, e o campo de busca do Diário quebra de linha em telas estreitas (320 px).
   Gráficos não alargam mais a página (canvas { max-width: 100% }).
2. Ícone novo: fundo azul #003a70 (mesmo do cabeçalho), folha + pulso em branco. Arquivos: icons/icon-192.png,
   icons/icon-512.png e icons/apple-touch-icon.png (180 px, novo). theme-color passou para #003a70.
3. Excluir com "Desfazer" (refeição, medida, bioimpedância, treino): sem pergunta de confirmação; aparece um aviso
   por 9 segundos com o botão Desfazer, que devolve o item à posição original. (Favoritos continuam pedindo confirmação.)
4. Versão única: js/00-config.js (APP_VERSION). O título, o texto "Versão" e o nome do cache do service worker
   saem dele. Para a próxima versão, mude só esse arquivo.

ARQUIVOS ALTERADOS / NOVOS
index.html, service-worker.js, css/app.css, js/00-config.js (novo), js/01-utils.js, js/03-nuvem.js,
js/04-diario.js, js/06-medidas.js, js/07-bio.js, js/14-treinos.js, js/99-main.js,
icons/icon-192.png, icons/icon-512.png, icons/apple-touch-icon.png (novo), ARQUITETURA.md, LEIA-ME-V46.txt (novo).
O manifest.webmanifest NÃO foi alterado (não veio no zip). Mantenha o que já está publicado.

COMO PUBLICAR
Copie os arquivos para as mesmas pastas do repositório, mantendo os caminhos. O service worker troca o cache sozinho
(diario-nutricional-v46). Para ver o ícone novo no celular, remova o app da tela inicial e instale de novo.

COMO TESTAR (celular ou DevTools em 360, 390 e 412 px)
- Em cada aba, a página não pode rolar para os lados (as tabelas largas rolam só dentro do próprio quadro).
- Excluir uma medida, uma refeição e um treino: tocar em Desfazer devolve o item no mesmo lugar.
- Excluir e esperar o aviso sumir: o item continua excluído e a nuvem sincroniza normalmente.
- Cabeçalho: título legível e indicador de nuvem visível com data curta.

NÃO ALTERADO NESTA VERSÃO (planejado)
V47: cartões no celular, barra inferior, margens de segurança, alvos de toque de 44 px.
V48: sincronização com mesclagem por registro e marcadores de exclusão.
```

## LEIA-ME

```text
DIÁRIO NUTRICIONAL V22 — PWA COM LOGIN

Base: Diário Nutricional V21 PWA. Mantém Gemini 3.8 Flash, funções nutricionais, gráficos, medidas, bioimpedância, mensagens de erro, e sincronização Supabase. Acrescenta tela de entrada com Supabase Auth, sessão persistente, criação de conta e recuperação/alteração de senha.

PUBLICAÇÃO / ATUALIZAÇÃO NO NETLIFY
1. Guarde uma cópia do site atual e exporte um backup JSON dos dados antes de atualizar.
2. Extraia este ZIP. Envie a pasta extraída ao Netlify Drop ou publique os arquivos no mesmo site Netlify já criado.
3. Confirme que index.html, manifest.webmanifest, service-worker.js e icons/ ficam na raiz do site.
4. O service worker usa um novo nome de cache para evitar servir a versão antiga.
5. Abra o endereço HTTPS do site. Na primeira entrada, informe URL do projeto Supabase e a chave pública publishable/anon. Não use service_role.
6. Entre com a conta já existente. O aplicativo só mostra o conteúdo após autenticação. A sessão é persistente neste dispositivo.

RECUPERAÇÃO DE SENHA
No Supabase Dashboard, Authentication > URL Configuration, adicione o endereço do site Netlify como Site URL e em Redirect URLs, incluindo a origem do site (por exemplo https://seu-site.netlify.app/**). Use o endereço real do seu site, não o exemplo. Depois, na tela de login, digite o e-mail e clique em “Esqueci a senha”. O link do e-mail retorna ao aplicativo para definir a nova senha. O modelo de e-mail de recuperação do Supabase também deve estar habilitado.

RLS / DADOS
- A tabela esperada é public.diary_data, com user_id uuid ligado a auth.users e RLS habilitado.
- O SQL VERIFICAR_RLS_SUPABASE.sql apenas consulta a configuração atual; não altera nada. Confira o resultado: RLS deve estar habilitado e as policies devem restringir leitura/escrita à própria conta (auth.uid() = user_id).
- Se as políticas estiverem ausentes/incorretas, use o arquivo Supabase_Diario_Nutricional_setup.sql original no SQL Editor somente depois de conferir a estrutura existente.
- A tela de login protege a interface; a segurança dos dados depende também das políticas RLS. O HTML público pode ser inspecionado, então use somente chave pública no navegador.
- Os dados locais são separados por usuário autenticado para evitar reutilização automática entre contas. Ao encontrar dados remotos, o app carrega a nuvem quando não existe cópia local associada àquela conta. Se houver cópia local da mesma conta, poderá pedir confirmação de sincronização.

OBSERVAÇÕES
- A recuperação de senha exige internet e URL de retorno permitida no Supabase.
- O login não resolve indisponibilidade/limites da API Gemini; mantém o tratamento de erros da V21.
- Teste após publicar: login, sair/entrar, recuperação de senha, registrar refeição, Texto IA, Foto IA, medidas, bioimpedância e sincronização.


VERSÃO V23: botão “Continuar com Google” integrado ao Supabase Auth via signInWithOAuth. O provedor Google deve estar habilitado no Supabase; a URL de retorno usada é a URL atual do GitHub Pages. Não coloque Client Secret no HTML.


VERSAO V24 - ALTERACAO
Ao clicar em Texto IA, o campo 'Alimentos / Descrição da Refeição' permanece exatamente como foi digitado. A IA preenche os campos nutricionais e observações. A Foto IA continua podendo preencher a descrição com os alimentos reconhecidos.

VERSAO V39 - REORGANIZACAO DO CODIGO (sem mudanca de funcionamento)
O index.html foi dividido em css/app.css e na pasta js/ (17 arquivos). Consulte ARQUITETURA.md para saber onde fica cada parte.
Ao publicar, envie a pasta inteira: index.html, css/, js/, icons/, supabase-config.js, service-worker.js e manifest.webmanifest na raiz do site.
O manifest.webmanifest nao veio neste pacote: mantenha o arquivo que ja esta publicado.

VERSAO V40
Menu lateral (recolhivel; gaveta no celular), relatorio por periodo, cardio sem tempo visivel nos treinos, IA com novas tentativas automaticas, limite de tempo e botao Cancelar. Publique a pasta inteira (index.html, css/, js/, service-worker.js).

VERSAO V42
IA mais rapida e transparente: removidas as 3 tentativas automaticas (uma chamada por clique; se falhar, clique de novo); mantidos a contagem em segundos e o botao Cancelar; contagem tambem na leitura de PDF da bioimpedancia e no relatorio. Timeout de 30 s nas refeicoes. Raciocinio interno do Gemini desligado (IA_THINKING), prompt/schema enxutos e maxOutputTokens 900. Cada chamada de IA grava um log na tabela ia_logs (tipo, status, duracao, erro): rode SQL_IA_LOGS.sql no Supabase uma vez. Sem a tabela o app funciona normalmente, apenas nao grava o log. Publique a pasta inteira.

V42 (ajuste da funcao dynamic-service, versao 9 no Supabase)
Nova funcao com modo rapido "refeicao" (o app envia modo: 'refeicao'): 1 tentativa, 25 s, raciocinio interno desligado, sem retentativas por erro 5xx. O limite diario (60/24 h) so conta chamadas que deram certo. A funcao devolve o cabecalho Server-Timing e o app grava pre_ms e gemini_ms em ia_logs. Aviso de limite diario agora mostra a mensagem real. Codigo da funcao: supabase-functions/dynamic-service/index.ts.

V42 (modelo reserva, funcao dynamic-service versao 10)
No modo rapido das refeicoes, se o modelo principal (secret GEMINI_MODEL) nao responder em 12 s ou der 404/429/500/503/504, a funcao tenta o modelo reserva (secret GEMINI_MODEL_FALLBACK, padrao gemini-3.1-flash-lite; valor "off" desativa). O aviso mostra "(modelo reserva)" quando ele responde, e ia_logs grava modelo, usou_reserva e motivo_reserva. Os demais modos (relatorio, bioimpedancia, edital, agenda) nao usam reserva.
```

