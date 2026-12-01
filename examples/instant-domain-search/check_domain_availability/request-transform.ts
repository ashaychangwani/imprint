function hash(value: string, seed: number): string {
  let h = seed;
  for (const c of value) {
    h = (h << 5) - h + (c.codePointAt(0) ?? 0);
    h |= 0;
  }
  return String(h);
}

export function transform(
  _method: string,
  _url: string,
  _responses: unknown[],
  params: Record<string, string | number | boolean> = {},
): { url: string } {
  if (typeof params.domains !== 'string')
    throw new Error('domains must be a comma-separated string');
  const names = params.domains
    .split(',')
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean)
    .join(',');
  if (!names) throw new Error('At least one full domain name is required');
  return {
    url: `https://instantdomainsearch.com/services/check?names=${encodeURIComponent(names)}&hash=${hash(names, 27)}`,
  };
}
