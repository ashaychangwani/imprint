export type DomainResult = { name: string; availability?: unknown; trust?: unknown };

export function extract(
  rawResponse: unknown,
  _context?: { params: Record<string, string | number | boolean>; responses: unknown[] },
): { results: DomainResult[] } {
  const response: unknown = typeof rawResponse === 'string' ? JSON.parse(rawResponse) : rawResponse;
  if (
    !response ||
    typeof response !== 'object' ||
    !Array.isArray((response as { results?: unknown }).results)
  ) {
    throw new Error('Expected domain availability results array');
  }
  const results: DomainResult[] = [];
  for (const entry of (response as { results: unknown[] }).results) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry))
      throw new Error('Expected a domain result object');
    const row = entry as Record<string, unknown>;
    // Empty identifying fields represent no result. Never synthesize a domain from caller input.
    if (row.name == null || row.name === '') continue;
    if (typeof row.name !== 'string') throw new Error('Expected domain name string');
    const result: DomainResult = { name: row.name };
    if (Object.prototype.hasOwnProperty.call(row, 'availability'))
      result.availability = row.availability;
    if (Object.prototype.hasOwnProperty.call(row, 'trust')) result.trust = row.trust;
    results.push(result);
  }
  return { results };
}
