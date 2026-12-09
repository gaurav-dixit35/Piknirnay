import Dexie, { type EntityTable } from 'dexie';
import type { ExpertCaseRecord, FarmProfileRecord } from './schemas';

export interface AdviceRecord { id: string; createdAt: string; snapshotId: string; modelVersion: string; payload: unknown; }
export interface ConsentRecord { id?: number; version: string; timestamp: string; essential: true; location: boolean; research: boolean; }
export interface SettingRecord { key: string; value: unknown; }
export interface SeasonRecord { id: string; createdAt: string; selectedCropIds: string[]; outcome?: string; }

class PikNirnayDatabase extends Dexie {
  farms!: EntityTable<FarmProfileRecord & { id: string }, 'id'>;
  seasons!: EntityTable<SeasonRecord, 'id'>;
  advice!: EntityTable<AdviceRecord, 'id'>;
  consents!: EntityTable<ConsentRecord, 'id'>;
  settings!: EntityTable<SettingRecord, 'key'>;
  expertCases!: EntityTable<ExpertCaseRecord, 'idempotencyKey'>;
  filters!: EntityTable<SettingRecord, 'key'>;
  constructor() {
    super('piknirnay-local');
    this.version(1).stores({ farms: 'id', seasons: 'id, createdAt', advice: 'id, createdAt', consents: '++id, timestamp', settings: 'key', expertCases: 'idempotencyKey, status, createdAt', filters: 'key' });
  }
}

export const db = typeof indexedDB === 'undefined' ? null : new PikNirnayDatabase();
export const LOCAL_SCHEMA_VERSION = 1;
