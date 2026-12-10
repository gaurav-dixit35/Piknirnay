export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: Table<
        { id: string; display_name: string; farm_data: Json; created_at: string; updated_at: string },
        { id: string; display_name?: string; farm_data?: Json },
        { display_name?: string; farm_data?: Json; updated_at?: string }
      >;
      user_roles: Table<
        { user_id: string; role: 'farmer' | 'expert' | 'admin'; created_at: string },
        { user_id: string; role: 'farmer' | 'expert' | 'admin' },
        never
      >;
      expert_cases: Table<
        { id: string; farmer_id: string; assigned_expert_id: string | null; idempotency_key: string; category: string; message: string; status: 'submitted' | 'assigned' | 'answered' | 'closed'; expert_reply: string | null; created_at: string; updated_at: string },
        { farmer_id: string; idempotency_key: string; category: string; message: string },
        { assigned_expert_id?: string | null; status?: 'submitted' | 'assigned' | 'answered' | 'closed'; expert_reply?: string | null; updated_at?: string }
      >;
      audit_events: Table<
        { id: number; actor_user_id: string | null; event_type: string; entity_type: string; entity_id: string; changed_fields: string[]; created_at: string },
        never,
        never
      >;
      market_price_observations: Table<
        { id: string; commodity_id: string; commodity_name: string; market_id: string; market_name: string; district: string; observed_on: string; min_price: number; max_price: number; modal_price: number; unit: string; source_name: string; source_record_id: string; source_url: string; fetched_at: string; published: boolean },
        never,
        never
      >;
      sowing_windows: Table<
        { id: string; crop_id: string; season: 'Kharif' | 'Rabi'; district: string; taluka: string | null; earliest_start: string; preferred_start: string; preferred_end: string; latest_end: string; valid_from: string | null; valid_until: string | null; source_name: string; source_url: string; source_season: string; reviewer: string | null; reviewed_at: string | null; status: 'draft' | 'reviewed' },
        never,
        never
      >;
      fertilizer_topics: Table<
        { id: string; category: string; title: Json; summary: Json; content: Json; safety: Json; source_name: string; source_url: string; reviewer: string | null; reviewed_at: string | null; status: 'draft' | 'reviewed' },
        never,
        never
      >;
    };
    Views: Record<string, never>;
    Functions: {
      backend_health: { Args: Record<string, never>; Returns: { status: 'ok'; schema_version: number }[] };
      has_app_role: { Args: { requested_role: 'farmer' | 'expert' | 'admin' }; Returns: boolean };
    };
    Enums: { app_role: 'farmer' | 'expert' | 'admin' };
    CompositeTypes: Record<string, never>;
  };
}
