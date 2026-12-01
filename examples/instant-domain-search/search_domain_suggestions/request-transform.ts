export function transform(
  _method: string,
  url: string,
  _responses: unknown[],
  params: Record<string, string | number | boolean> = {},
) {
  const parsed = new URL(url);
  const query = String(params.query);
  let hash = 42;
  for (const character of query) {
    hash = (hash << 5) - hash + (character.codePointAt(0) ?? 0);
    hash |= 0;
  }
  parsed.pathname = `/services/servec/after/${encodeURIComponent(query)}`;
  parsed.searchParams.set('hash', String(hash));
  return parsed.toString();
}
