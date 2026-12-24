import { describe, it, expect } from "vitest";
import { fetchAllPages } from "./fetchAllPages";

describe("fetchAllPages", () => {
  it("traz todos os lançamentos mesmo acima de 1000 linhas", async () => {
    const banco = Array.from({ length: 3008 }, (_, i) => i);
    const { data, error } = await fetchAllPages<number>(async (from, to) => ({
      data: banco.slice(from, to + 1).slice(0, 1000), // servidor limita a 1000
      error: null,
    }));
    expect(error).toBeNull();
    expect(data).toEqual(banco);
  });

  it("devolve o erro se alguma página falhar", async () => {
    const { data, error } = await fetchAllPages<number>(async (from) =>
      from === 0 ? { data: Array(1000).fill(1), error: null } : { data: null, error: { message: "falhou" } },
    );
    expect(data).toBeNull();
    expect(error.message).toBe("falhou");
  });
});
