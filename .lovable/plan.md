# Ciclo de fatura por cartão

## Problema

Hoje existe um único dia de virada de ciclo (`user_preferences.cycle_start_day`) aplicado a todos os lançamentos. Ao trocar de 25 para 16, dois efeitos indesejados aparecem: lançamentos antigos e parcelas de dívidas sem cartão passam a ser reagrupados em ciclos diferentes dos originais, e o comportamento fica inconsistente com cartões que fecham em datas diferentes (dia 15 e dia 24).

## Solução escolhida

O dia de virada passa a ser derivado do cartão de cada lançamento:

- Lançamento **com cartão**: virada = `dia_fechamento + 1` do cartão (fechamento 15 → ciclo 16; fechamento 24 → ciclo 25).
- Lançamento **sem cartão** (dinheiro, débito, parcelas antigas, importações antigas): virada = dia padrão global das preferências, que volta a ser **25**.

O ciclo continua sendo um período único de orçamento no app (o "ciclo de agosto", por exemplo). O que muda é que cada lançamento é encaixado no ciclo pela régua do seu próprio cartão. Na prática:

```text
Ciclo "Agosto"
  cartão fecha 15  ->  16/07 a 15/08
  cartão fecha 24  ->  25/07 a 24/08
  sem cartão (25)  ->  25/07 a 24/08
```

Assim, nada do histórico é remexido, cada fatura cai no mês certo, e metas/orçamentos/relatórios somam tudo dentro do mesmo rótulo de ciclo.

## O que muda na prática

1. Preferência global volta a 25 e passa a se chamar, na tela de Preferências, "dia de virada padrão (lançamentos sem cartão)", com texto explicando que cartões usam o próprio fechamento.
2. Dashboard, metas, orçamento por categoria, grupos de categorias e relatórios passam a usar o encaixe por cartão. Os totais de um ciclo passam a incluir cada compra na fatura correta.
3. Relatórios de cartão que já usam o período de fatura continuam iguais — o alinhamento agora é o mesmo do resto do app.
4. Comparativos entre ciclos e projeção de parcelas seguem a mesma regra, para não haver divergência entre telas.

## Detalhes técnicos

- Novo util `src/utils/cicloPorCartao.ts`:
  - `viradaDoLancamento(t, cartoes, diaPadrao)` → retorna o dia de virada efetivo (fechamento do cartão + 1, com clamp 1–28, ou `diaPadrao`).
  - `chaveCicloDeData(data, dia)` → índice `ano*12+mês` do ciclo a que a data pertence (mês do fim do ciclo), permitindo comparar ciclos com réguas diferentes.
  - `pertenceAoCiclo(t, ciclo, cartoes, diaPadrao)` → compara a chave do lançamento com a chave do ciclo selecionado.
- `filtrarPorCiclo` em `src/utils/calculosFinanceiros.ts` ganha parâmetros opcionais `cartoes` e `diaPadrao`. Sem eles, mantém o comportamento atual por intervalo de datas (compatibilidade com chamadas que não têm acesso aos cartões).
- Novo hook `useCicloFiltro()` que junta `useCartoes()` + `useCycleStartDay()` e devolve uma função de filtro pronta, usada por `useDashboardData`, `useComparativoSimulacao`, `useDashboardInsights`, `EvolucaoReceitasDespesas`, `EvolucaoGrupos`, `TendenciasInsights` e `useParcelasFuturas`.
- `gerarCiclosFinanceiros` continua gerando a linha do tempo de ciclos pelo dia padrão (rótulos e limites do ciclo de orçamento); a associação de cada lançamento é que passa a ser por cartão.
- Parcelas projetadas herdam o `cartao_id` da compra original, então caem automaticamente na régua certa.
- Nenhuma alteração de schema é necessária: `cartoes_credito.dia_fechamento` e `lancamentos.cartao_id` já existem. Apenas o valor de `user_preferences.cycle_start_day` volta para 25 (ajuste feito por você na tela de Preferências, ou aplicado como parte da entrega, se preferir).
- Correções auxiliares: proteger `EvolucaoGrupos` contra props indefinidas (erro de tela branca já observado).
