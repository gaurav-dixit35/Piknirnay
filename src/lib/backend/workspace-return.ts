const workspacePath = /^\/(?:admin|expert)(?:\/|$)/;
const localOrigin = 'https://piknirnay.internal';

export function safeWorkspaceReturnPath(value: string | null): string | null {
  if (!value?.startsWith('/') || value.startsWith('//')) return null;
  try {
    const destination = new URL(value, localOrigin);
    if (destination.origin !== localOrigin || !workspacePath.test(destination.pathname)) return null;
    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return null;
  }
}
