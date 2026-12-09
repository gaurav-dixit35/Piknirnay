import fs from 'node:fs';

const locales = ['mr', 'hi', 'en'];
const dictionaries = Object.fromEntries(locales.map(locale => [locale, JSON.parse(fs.readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8'))]));
function flatten(value, prefix = '') {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return child && typeof child === 'object' ? flatten(child, path) : [[path, child]];
  });
}
const flattened = Object.fromEntries(locales.map(locale => [locale, flatten(dictionaries[locale])]));
const base = new Map(flattened.en);
const keys = new Set(base.keys());
const placeholders = text => [...text.matchAll(/\{([^{}]+)\}/g)].map(match => match[1]).sort().join(',');
let errors = 0;
for (const locale of locales) {
  const entries = new Map(flattened[locale]);
  for (const key of keys) {
    const value = entries.get(key);
    if (typeof value !== 'string' || !value.trim()) { console.error(`${locale}: missing or empty ${key}`); errors++; }
    else if (placeholders(value) !== placeholders(base.get(key))) { console.error(`${locale}: placeholder mismatch ${key}`); errors++; }
  }
  for (const key of entries.keys()) if (!keys.has(key)) { console.error(`${locale}: extra key ${key}`); errors++; }
}
if (errors) process.exit(1);
console.log(`i18n check passed: ${keys.size} keys present and non-empty in ${locales.join(', ')}`);
