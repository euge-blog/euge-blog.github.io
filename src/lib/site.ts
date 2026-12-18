export const siteTitle = 'Eugenio Culurciello Blog';
export const siteDescription = 'A blog about my work and interests.';
export const siteAuthor = 'Eugenio Culurciello';

export function xmlEscape(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}
