# Ciclo próprio para os relatórios do WhatsApp

## Primeiro: o relatório de ontem estava certo

Conferi os lançamentos do grupo Alimentação da semana (segunda 17/08 em diante) e o total de R$ 464,67 batia exatamente com o que existia no banco no momento do envio (21/08, 16h):

```text
17/08  iFood                      29,42
17/08  Supermercado e Padaria    126,19
19/08  FITPRO SOFIT               13,99
19/08  Supermercados BH          164,07
19/08  Frutos de Goiás            35,00
19/08  Supermercado e Padaria     96,00
                          total  464,67
```

Os lançamentos de 20/08 (iFood 27,17) e 21/08 (Domino's 122,10) só foram importados hoje (22/08, 15h UTC) — por isso não entraram. Somando os dois, o valor "real" que você esperava (R$ 613,94) aparece. Ou seja: o cálculo semanal está correto; o que faltou foi a importação do extrato antes do envio. Nenhuma correção de cálculo semanal é necessária.

## O que muda: dia de virada só para o WhatsApp

Hoje o bloco "Saldo do mês por categoria" e o "Saldo do ciclo" do relatório usam o dia de virada padrão do app (25). Vamos permitir que você defina um dia próprio (ex.: 16, para acompanhar o fechamento dos cartões) que vale **apenas** para os relatórios do WhatsApp — diário e semanal. O ciclo do app continua intacto.

Comportamento:
- Novo campo na configuração do WhatsApp: "Dia de virada do ciclo nos relatórios" (1 a 28), com opção "Usar o padrão do app".
- Vale para todos os telefones cadastrados, como as demais preferências.
- Afeta: saldo do ciclo, período exibido no rodapé do relatório, dias restantes, saldo do mês por categoria e a busca de orçamento por ciclo.

## Detalhes técnicos

1. Migração: coluna `whatsapp_cycle_day smallint null` em `whatsapp_finance_users` (null = usar `user_preferences.cycle_start_day`).
2. `src/hooks/useWhatsAppConfig.ts`: incluir `whatsapp_cycle_day` no tipo `WhatsAppPreferences`, no load, no save (aplicado a todos os telefones) e no insert de novo telefone.
3. `src/components/financas/WhatsAppConfig.tsx`: seletor "Dia de virada do ciclo nos relatórios" com opção "Padrão do app (dia N)" + dias 1–28, e texto explicando que não altera o ciclo do app.
4. `supabase/functions/whatsapp-weekly-report/index.ts`: incluir a coluna no `SELECT_COLS` e usar `user.whatsapp_cycle_day ?? prefs.cycle_start_day` em `getCurrentCycle` e no `ciclo_id` usado para buscar orçamentos.
5. `supabase/functions/whatsapp-daily-report/index.ts`: mesma substituição no cálculo do ciclo.
6. Sem mudança no template Twilio — o texto do período já é variável.
