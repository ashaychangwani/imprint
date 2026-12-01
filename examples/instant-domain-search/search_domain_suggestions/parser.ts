type Params = Record<string, string | number | boolean>;
type SourceResult = Record<string, unknown>;
const fields = [
  'label',
  'tld',
  'words',
  'rank',
  'similarity',
  'score',
  'etldCount',
  'isRegistered',
  'isRegisteredAsOf',
  'czdap',
  'securityTrails',
  'qualityScore',
  'mlScore',
  'markets',
  'listings',
] as const;

export function extract(
  rawResponse: unknown,
  context?: { params: Params; responses: unknown[] },
): { query: string | null; location: { country: string; city: string }; results: SourceResult[] } {
  const response =
    typeof rawResponse === 'string' ? (JSON.parse(rawResponse) as unknown) : rawResponse;
  if (
    !response ||
    typeof response !== 'object' ||
    !Array.isArray((response as { results?: unknown }).results)
  ) {
    throw new Error('Expected suggestion response with a results array');
  }
  const source = (response as { results: unknown[] }).results;
  const results: SourceResult[] = [];
  for (const value of source) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error('Expected a suggestion object');
    }
    const item = value as SourceResult;
    const emptyLabel = item.label == null || item.label === '';
    const emptyTld = item.tld == null || item.tld === '';
    if (emptyLabel && emptyTld) continue;
    if (
      typeof item.label !== 'string' ||
      !item.label ||
      typeof item.tld !== 'string' ||
      !item.tld
    ) {
      throw new Error('Suggestion is missing a label or TLD');
    }
    const result: SourceResult = { domain: `${item.label}.${item.tld}` };
    for (const field of fields) {
      if (Object.prototype.hasOwnProperty.call(item, field)) result[field] = item[field];
    }
    results.push(result);
  }
  return {
    query: typeof context?.params.query === 'string' ? context.params.query : null,
    location: { country: 'US', city: 'San Jose' },
    results,
  };
}
