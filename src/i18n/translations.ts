import en from '../../messages/en.json';
import mr from '../../messages/mr.json';
import hi from '../../messages/hi.json';

// Existing components use the flat `t[locale][key]` access pattern.
// Keep this adapter while screens are migrated to namespaced message keys.
export const t = { en: en.common, mr: mr.common, hi: hi.common } as const;
