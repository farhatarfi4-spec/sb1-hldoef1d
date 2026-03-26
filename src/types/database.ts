export interface Database {
  public: {
    Tables: {
      detector_sessions: {
        Row: {
          id: string;
          user_id: string;
          started_at: string;
          ended_at: string | null;
          location: string | null;
          ground_balance: number;
          sensitivity: number;
          discrimination: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          started_at?: string;
          ended_at?: string | null;
          location?: string | null;
          ground_balance?: number;
          sensitivity?: number;
          discrimination?: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          started_at?: string;
          ended_at?: string | null;
          location?: string | null;
          ground_balance?: number;
          sensitivity?: number;
          discrimination?: number;
          notes?: string | null;
          created_at?: string;
        };
      };
      detector_finds: {
        Row: {
          id: string;
          session_id: string;
          user_id: string;
          target_type: string;
          signal_strength: number;
          depth: number;
          conductivity: number;
          ferrous: boolean;
          latitude: number | null;
          longitude: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          user_id: string;
          target_type: string;
          signal_strength: number;
          depth: number;
          conductivity: number;
          ferrous?: boolean;
          latitude?: number | null;
          longitude?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          user_id?: string;
          target_type?: string;
          signal_strength?: number;
          depth?: number;
          conductivity?: number;
          ferrous?: boolean;
          latitude?: number | null;
          longitude?: number | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      detector_settings: {
        Row: {
          id: string;
          user_id: string;
          profile_name: string;
          ground_balance: number;
          sensitivity: number;
          discrimination: number;
          threshold: number;
          volume: number;
          is_default: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          profile_name: string;
          ground_balance?: number;
          sensitivity?: number;
          discrimination?: number;
          threshold?: number;
          volume?: number;
          is_default?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          profile_name?: string;
          ground_balance?: number;
          sensitivity?: number;
          discrimination?: number;
          threshold?: number;
          volume?: number;
          is_default?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
