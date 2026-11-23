/**
 * Converte um caminho de /public (ex.: '/images/x.webp') para o endereço certo
 * conforme onde o site está hospedado. Na raiz de um domínio fica igual; numa
 * subpasta ou numa página de visualização vira um caminho relativo.
 */
export function asset<T extends string | null>(path: T): T {
  if (!path || !path.startsWith('/')) return path
  return (import.meta.env.BASE_URL + path.slice(1)) as T
}
