/**
 * Encaixe de lançamentos em ciclos financeiros considerando o cartão usado.
 *
 * Regra:
 * - Lançamento COM cartão  -> virada = dia_fechamento + 1 do cartão
 * - Lançamento SEM cartão  -> virada = dia padrão global (user_preferences.cycle_start_day)
 *
 * Como cada régua produz períodos diferentes, a comparação é feita por
 * "chave de ciclo" (mês de fechamento do ciclo), e não por intervalo bruto de datas.
 */
import { Transacao, CartaoCredito } from "@/types";
import { DEFAULT_CYCLE_START_DAY } from "@/utils/financas";

export interface CicloRange {
  inicio: Date | string;
  fim: Date | string;
}

const clampDay = (d?: number | null) =>
  Math.max(1, Math.min(28, d || DEFAULT_CYCLE_START_DAY));

/** Dia de virada efetivo para uma transação. */
export const viradaDoLancamento = (
  transacao: Transacao,
  cartoes: CartaoCredito[] = [],
  diaPadrao: number = DEFAULT_CYCLE_START_DAY
): number => {
  const cartaoId = (transacao as any)?.cartaoId;
  if (cartaoId) {
    const cartao = cartoes.find(c => c.id === cartaoId);
    if (cartao?.diaFechamento) {
      return clampDay(cartao.diaFechamento + 1);
    }
  }
  return clampDay(diaPadrao);
};

/**
 * Chave do ciclo a que uma data pertence, dada uma virada.
 * A chave é o índice (ano*12 + mês) do mês em que o ciclo termina.
 */
export const chaveCicloDeData = (data: Date, dia: number): number => {
  const d = new Date(data);
  const startDay = clampDay(dia);
  // Ciclo iniciado em startDay do mês M termina no mês M+1.
  const mesFim = d.getDate() >= startDay ? d.getMonth() + 1 : d.getMonth();
  return d.getFullYear() * 12 + mesFim;
};

/** Chave do ciclo selecionado (usa a data de fim do período). */
export const chaveDoCiclo = (ciclo: CicloRange): number => {
  const fim = new Date(ciclo.fim);
  return fim.getFullYear() * 12 + fim.getMonth();
};

/** Verifica se uma transação pertence ao ciclo, usando a régua do seu cartão. */
export const pertenceAoCiclo = (
  transacao: Transacao,
  ciclo: CicloRange,
  cartoes: CartaoCredito[] = [],
  diaPadrao: number = DEFAULT_CYCLE_START_DAY
): boolean => {
  if (!transacao?.data) return false;
  const data = transacao.data instanceof Date ? new Date(transacao.data) : new Date(transacao.data);
  if (isNaN(data.getTime())) return false;
  const virada = viradaDoLancamento(transacao, cartoes, diaPadrao);
  return chaveCicloDeData(data, virada) === chaveDoCiclo(ciclo);
};

/** Período efetivo (início/fim) do ciclo selecionado para uma dada virada. */
export const periodoDoCiclo = (ciclo: CicloRange, dia: number) => {
  const chave = chaveDoCiclo(ciclo);
  const startDay = clampDay(dia);
  const anoFim = Math.floor(chave / 12);
  const mesFim = chave % 12;
  const inicio = new Date(anoFim, mesFim - 1, startDay, 0, 0, 0, 0);
  const fim = new Date(anoFim, mesFim, startDay - 1, 23, 59, 59, 999);
  return { inicio, fim };
};
