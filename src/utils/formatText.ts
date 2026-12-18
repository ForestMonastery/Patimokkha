export function stripMarkup(text: string): string {
  return text
    .replace(/==(ruling|exception|def|special|disputed):([\s\S]*?)==/g, '$2')
    .replace(/\*\*([\s\S]*?)\*\*/g, '$1')
    .replace(/\*([^*]+?)\*/g, '$1');
}

export function normalizeTextForSearch(input: string): string {
  return input
    .replace(/\u200D/g, '')
    .toLowerCase()
    .trim();
}

export function extractSnippet(text: string, query: string, radius = 85): string {
  const clean = stripMarkup(text).replace(/\s+/g, ' ').trim();
  if (!query.trim()) {
    return clean.slice(0, radius * 2) + (clean.length > radius * 2 ? '…' : '');
  }
  const normClean = normalizeTextForSearch(clean);
  const normQuery = normalizeTextForSearch(query);
  const idx = normClean.indexOf(normQuery);
  if (idx === -1) {
    return clean.slice(0, radius * 2) + (clean.length > radius * 2 ? '…' : '');
  }
  const start = Math.max(0, idx - radius);
  const end = Math.min(clean.length, idx + query.length + radius);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end)}${suffix}`;
}
