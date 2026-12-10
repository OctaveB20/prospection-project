// Les placeholders [À COMPLÉTER], [téléphone]… restent visibles et surlignés tant qu'ils ne sont pas remplis.
const echapper = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function avecPlaceholders(texte: string): string {
  return echapper(texte).replace(/\[([^\]]+)\]/g, '<span class="placeholder">[$1]</span>');
}

export const estPlaceholder = (texte: string | null | undefined) => !texte || /^\[.*\]$/.test(texte.trim());
