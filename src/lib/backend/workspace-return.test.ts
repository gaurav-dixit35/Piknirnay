import { describe, expect, it } from 'vitest';
import { safeWorkspaceReturnPath } from './workspace-return';

describe('safe workspace return path', () => {
  it('preserves admin and expert routes after sign-in', () => {
    expect(safeWorkspaceReturnPath('/admin/dashboard?view=cases#recent')).toBe('/admin/dashboard?view=cases#recent');
    expect(safeWorkspaceReturnPath('/expert/cases')).toBe('/expert/cases');
  });

  it('rejects external, protocol-relative, and non-workspace destinations', () => {
    expect(safeWorkspaceReturnPath('https://evil.example/admin')).toBeNull();
    expect(safeWorkspaceReturnPath('//evil.example/admin')).toBeNull();
    expect(safeWorkspaceReturnPath('/farmer/dashboard')).toBeNull();
  });
});
