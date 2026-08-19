/**
 * Hand-written Supabase database types.
 * These mirror the SQL schema in supabase/migrations/0001_init.sql.
 * After running the migrations, you can regenerate them with:
 *   npx supabase gen types typescript --project-id <PROJECT_ID> > src/types/database.ts
 */

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: {
          id: string
          order_number: string
          customer_name: string
          phone: string
          email: string
          surprise_type: string
          package_name: string
          package_price: number
          recipient_name: string
          recipient_nickname: string | null
          relationship: string | null
          event_date: string
          personal_message: string
          favorite_song: string | null
          special_memory: string | null
          custom_quote: string | null
          status: string
          payment_status: string
          website_url: string | null
          admin_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_number: string
          customer_name: string
          phone: string
          email: string
          surprise_type: string
          package_name: string
          package_price: number
          recipient_name: string
          recipient_nickname?: string | null
          relationship?: string | null
          event_date: string
          personal_message: string
          favorite_song?: string | null
          special_memory?: string | null
          custom_quote?: string | null
          status?: string
          payment_status?: string
          website_url?: string | null
          admin_notes?: string | null
        }
        Update: {
          id?: string
          order_number?: string
          customer_name?: string
          phone?: string
          email?: string
          surprise_type?: string
          package_name?: string
          package_price?: number
          recipient_name?: string
          recipient_nickname?: string | null
          relationship?: string | null
          event_date?: string
          personal_message?: string
          favorite_song?: string | null
          special_memory?: string | null
          custom_quote?: string | null
          status?: string
          payment_status?: string
          website_url?: string | null
          admin_notes?: string | null
        }
        Relationships: []
      }
      order_files: {
        Row: {
          id: string
          order_id: string
          file_type: string
          file_name: string
          storage_path: string
          file_size: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          file_type: string
          file_name: string
          storage_path: string
          file_size: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          file_type?: string
          file_name?: string
          storage_path?: string
          file_size?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'order_files_order_id_fkey'
            columns: ['order_id']
            referencedRelation: 'orders'
            referencedColumns: ['id']
          },
        ]
      }
      admin_users: {
        Row: {
          id: string
          user_id: string
          email: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          email: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          email?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_order: {
        Args: { payload: Record<string, unknown> }
        Returns: Record<string, unknown>
      }
      create_order_file: {
        Args: {
          p_order_id: string
          p_file_type: string
          p_file_name: string
          p_storage_path: string
          p_file_size: number
        }
        Returns: Record<string, unknown>
      }
      is_admin: {
        Args: Record<string, never>
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}