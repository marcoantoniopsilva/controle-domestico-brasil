/**
 * O Supabase devolve no máximo 1000 linhas por consulta, mesmo com um range maior.
 * Busca página por página até acabar, para que registros antigos não "sumam".
 * A consulta precisa ter uma ordenação estável (ex.: data + id).
 */
export async function fetchAllPages<T>(
  page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: any }>,
  pageSize: number = 1000,
): Promise<{ data: T[] | null; error: any }> {
  const all: T[] = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await page(from, from + pageSize - 1);
    if (error) return { data: null, error };
    const rows = data ?? [];
    all.push(...rows);
    if (rows.length < pageSize) break;
  }
  return { data: all, error: null };
}
