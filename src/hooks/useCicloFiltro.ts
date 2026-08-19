import { useCallback, useMemo } from "react";
import { Transacao } from "@/types";
import { useCartoes } from "./useCartoes";
import { useCycleStartDay } from "./useCycleStartDay";
import { pertenceAoCiclo, CicloRange } from "@/utils/cicloPorCartao";

/**
 * Filtro de ciclo consciente do cartão: cada lançamento entra no ciclo
 * conforme o fechamento do seu cartão (ou o dia padrão, se não houver cartão).
 */
export function useCicloFiltro() {
  const { cartoes } = useCartoes();
  const diaPadrao = useCycleStartDay();

  const filtrar = useCallback(
    (transacoes: Transacao[] = [], ciclo?: CicloRange | null): Transacao[] => {
      if (!ciclo) return [];
      return (transacoes || []).filter(t => pertenceAoCiclo(t, ciclo, cartoes, diaPadrao));
    },
    [cartoes, diaPadrao]
  );

  return useMemo(() => ({ filtrar, cartoes, diaPadrao }), [filtrar, cartoes, diaPadrao]);
}
