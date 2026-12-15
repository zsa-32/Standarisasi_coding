import colors from 'picocolors';

export function pesan(topik = 'standarisasi build') {
  return `Praktik selesai - ${colors.green(topik)}`;
}
