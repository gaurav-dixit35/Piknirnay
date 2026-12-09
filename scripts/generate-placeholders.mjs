import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('public/images');
const sets = {
  crops: ['soybean','cotton','tur','maize','jowar','moong','urad','wheat','chana','rabi-jowar'],
  soils: ['black-cotton','red','light-murum','medium'],
  water: ['well','canal','borewell','rain-only'],
  risk: ['cautious','balanced','ambitious'],
  fit: ['good','caution','poor'],
  fertilizer: ['basics','organic','chemical','biofertilizer','soil-health','safe-use','common-mistakes','crop-notes'],
};
const icon = (title, subtitle, size = 512) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512" role="img" aria-labelledby="title"><title id="title">${title} placeholder</title><rect width="512" height="512" rx="72" fill="#e8efe4"/><path d="M256 390V210m0 75c-92 0-126-62-126-125 77 0 126 35 126 125Zm0-44c0-86 50-136 126-136 0 69-30 136-126 136Z" fill="none" stroke="#3e7047" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><text x="256" y="450" text-anchor="middle" font-family="sans-serif" font-size="26" fill="#33483a">${title}</text><text x="256" y="483" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#647561">${subtitle}</text></svg>`;
const appIcon = size => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512"><title>PikNirnay application icon</title><rect width="512" height="512" rx="112" fill="#e8efe4"/><path d="M256 374V209m0 76c-81 0-112-55-112-111 68 0 112 31 112 111Zm0-39c0-76 44-120 111-120 0 61-27 120-111 120Z" fill="none" stroke="#245c3a" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
fs.mkdirSync(root, { recursive: true });
for (const [group, names] of Object.entries(sets)) {
  for (const name of names) {
    const subject = name.replaceAll('-', ' ');
    fs.writeFileSync(path.join(root, `${group}-${name}.svg`), icon(subject, 'PLACEHOLDER · replace after review'));
  }
}
fs.writeFileSync(path.join(root, 'piknirnay-192.svg'), appIcon(192));
fs.writeFileSync(path.join(root, 'piknirnay-512.svg'), appIcon(512));
fs.writeFileSync(path.join(root, 'splash-placeholder.svg'), icon('PikNirnay', 'Offline splash placeholder'));
fs.writeFileSync(path.join(root, 'empty-state-placeholder.svg'), icon('No sample available', 'PLACEHOLDER'));
