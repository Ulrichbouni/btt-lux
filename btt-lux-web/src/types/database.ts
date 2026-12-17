export type Database = {
  public: {
    tables: {
      products: {
        Row: {
          id: string
          name: string
          category: string | null
          thickness: string | null
          price_ttc: number
          stock_status: string | null
          image_url: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          category?: string | null
          thickness?: string | null
          price_ttc?: number
          stock_status?: string | null
          image_url?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          category?: string | null
          thickness?: string | null
          price_ttc?: number
          stock_status?: string | null
          image_url?: string | null
          created_at?: string | null
        }
      }
      accessories: {
        Row: {
          id: string
          name: string
          price_ttc: number
          stock_status: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          price_ttc?: number
          stock_status?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          price_ttc?: number
          stock_status?: string | null
          created_at?: string | null
        }
      }
      quotes: {
        Row: {
          id: string
          user_id: string | null
          city: string | null
          address: string | null
          floor: number | null
          surface: number | null
          panel_count: number | null
          unit_price: number | null
          estimated_cost: number | null
          discount_pct: number | null
          transport_fees: number | null
          other_fees: number | null
          total_final: number | null
          status: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          user_id?: string | null
          city: string
          address: string
          floor?: number | null
          surface: number
          panel_count: number
          unit_price?: number | null
          estimated_cost?: number | null
          discount_pct?: number | null
          transport_fees?: number | null
          other_fees?: number | null
          total_final?: number | null
          status?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string | null
          city?: string
          address?: string
          floor?: number | null
          surface?: number
          panel_count?: number
          unit_price?: number | null
          estimated_cost?: number | null
          discount_pct?: number | null
          transport_fees?: number | null
          other_fees?: number | null
          total_final?: number | null
          status?: string | null
          created_at?: string | null
        }
      }
      payments: {
        Row: {
          id: string
          user_id: string | null
          quote_id: string | null
          method: string | null
          amount: number
          reference: string | null
          transaction_id: string | null
          status: string | null
          payment_data: any
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          user_id?: string | null
          quote_id?: string | null
          method?: string | null
          amount: number
          reference?: string | null
          transaction_id?: string | null
          status?: string | null
          payment_data?: any
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string | null
          quote_id?: string | null
          method?: string | null
          amount?: number
          reference?: string | null
          transaction_id?: string | null
          status?: string | null
          payment_data?: any
          created_at?: string | null
          updated_at?: string | null
        }
      }
    }
    views: { [_ in never]: never }
    functions: { [_ in never]: never }
    enums: { [_ in never]: never }
    composite_types: { [_ in never]: never }
  }
}

type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json }