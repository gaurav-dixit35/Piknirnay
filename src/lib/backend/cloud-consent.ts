const consentKey = (userId: string) => `pn-cloud-sync-consent:${userId}`;

export function hasCloudSyncConsent(userId: string) {
  if (typeof localStorage === 'undefined') return false;
  return localStorage.getItem(consentKey(userId)) === 'v1';
}

export function setCloudSyncConsent(userId: string, allowed: boolean) {
  if (typeof localStorage === 'undefined') return;
  if (allowed) localStorage.setItem(consentKey(userId), 'v1');
  else localStorage.removeItem(consentKey(userId));
}
