/** Lower case without accents, so «μετοχη» finds «Μετοχή». A final ς counts as σ. */
export const plain = (text: string) =>
    text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ς/g, 'σ');
