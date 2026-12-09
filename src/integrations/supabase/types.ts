export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      about_content: {
        Row: {
          created_at: string
          description: string | null
          description_en: string | null
          id: string
          image_url: string | null
          mission: string | null
          mission_en: string | null
          title: string
          title_en: string | null
          updated_at: string
          values: string[] | null
          values_en: string[] | null
          vision: string | null
          vision_en: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          description_en?: string | null
          id?: string
          image_url?: string | null
          mission?: string | null
          mission_en?: string | null
          title: string
          title_en?: string | null
          updated_at?: string
          values?: string[] | null
          values_en?: string[] | null
          vision?: string | null
          vision_en?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          description_en?: string | null
          id?: string
          image_url?: string | null
          mission?: string | null
          mission_en?: string | null
          title?: string
          title_en?: string | null
          updated_at?: string
          values?: string[] | null
          values_en?: string[] | null
          vision?: string | null
          vision_en?: string | null
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          owner_user_id: string | null
          rate_limit_per_min: number
          revoked_at: string | null
          scopes: string[]
          updated_at: string
          usage_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          owner_user_id?: string | null
          rate_limit_per_min?: number
          revoked_at?: string | null
          scopes?: string[]
          updated_at?: string
          usage_count?: number
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          owner_user_id?: string | null
          rate_limit_per_min?: number
          revoked_at?: string | null
          scopes?: string[]
          updated_at?: string
          usage_count?: number
        }
        Relationships: []
      }
      api_usage_log: {
        Row: {
          api_key_id: string | null
          created_at: string
          endpoint: string
          id: number
          ip: string | null
          method: string
          response_ms: number | null
          status_code: number
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          created_at?: string
          endpoint: string
          id?: number
          ip?: string | null
          method: string
          response_ms?: number | null
          status_code: number
          user_agent?: string | null
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          endpoint?: string
          id?: number
          ip?: string | null
          method?: string
          response_ms?: number | null
          status_code?: number
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "api_usage_log_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_requests: {
        Row: {
          amount: number | null
          approved_at: string | null
          approved_by: string | null
          approver_role: string
          created_at: string
          currency: string | null
          delegated_to: string | null
          entity_id: string
          entity_label: string | null
          entity_type: string
          id: string
          notes: string | null
          rejection_reason: string | null
          requested_by: string | null
          signature_data: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          approved_at?: string | null
          approved_by?: string | null
          approver_role?: string
          created_at?: string
          currency?: string | null
          delegated_to?: string | null
          entity_id: string
          entity_label?: string | null
          entity_type: string
          id?: string
          notes?: string | null
          rejection_reason?: string | null
          requested_by?: string | null
          signature_data?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          approved_at?: string | null
          approved_by?: string | null
          approver_role?: string
          created_at?: string
          currency?: string | null
          delegated_to?: string | null
          entity_id?: string
          entity_label?: string | null
          entity_type?: string
          id?: string
          notes?: string | null
          rejection_reason?: string | null
          requested_by?: string | null
          signature_data?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string | null
          content: string
          content_en: string | null
          cover_image: string | null
          created_at: string
          deleted_at: string | null
          excerpt: string | null
          excerpt_en: string | null
          id: string
          preview_token: string | null
          published: boolean
          published_at: string | null
          slug: string
          tags: string[]
          title: string
          title_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          content: string
          content_en?: string | null
          cover_image?: string | null
          created_at?: string
          deleted_at?: string | null
          excerpt?: string | null
          excerpt_en?: string | null
          id?: string
          preview_token?: string | null
          published?: boolean
          published_at?: string | null
          slug: string
          tags?: string[]
          title: string
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          author?: string | null
          content?: string
          content_en?: string | null
          cover_image?: string | null
          created_at?: string
          deleted_at?: string | null
          excerpt?: string | null
          excerpt_en?: string | null
          id?: string
          preview_token?: string | null
          published?: boolean
          published_at?: string | null
          slug?: string
          tags?: string[]
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      branches: {
        Row: {
          address: string | null
          city: string | null
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          phone: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "branches_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_channel_members: {
        Row: {
          channel_id: string
          id: string
          joined_at: string
          last_read_at: string | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_id: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          role?: string
          user_id: string
        }
        Update: {
          channel_id?: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_channel_members_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "chat_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_channels: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_private: boolean
          name: string
          reference_id: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_private?: boolean
          name: string
          reference_id?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_private?: boolean
          name?: string
          reference_id?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          attachments: Json | null
          channel_id: string
          content: string
          created_at: string
          edited_at: string | null
          id: string
          reply_to_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          channel_id: string
          content: string
          created_at?: string
          edited_at?: string | null
          id?: string
          reply_to_id?: string | null
          user_id: string
        }
        Update: {
          attachments?: Json | null
          channel_id?: string
          content?: string
          created_at?: string
          edited_at?: string | null
          id?: string
          reply_to_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "chat_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      client_documents: {
        Row: {
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          mime_type: string | null
          updated_at: string
          uploaded_by_admin: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          updated_at?: string
          uploaded_by_admin?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          updated_at?: string
          uploaded_by_admin?: boolean
          user_id?: string
        }
        Relationships: []
      }
      company_benefits: {
        Row: {
          created_at: string
          description: string
          description_en: string | null
          icon: string
          id: string
          is_active: boolean | null
          sort_order: number | null
          title: string
          title_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          description_en?: string | null
          icon?: string
          id?: string
          is_active?: boolean | null
          sort_order?: number | null
          title: string
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          description_en?: string | null
          icon?: string
          id?: string
          is_active?: boolean | null
          sort_order?: number | null
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contact_info: {
        Row: {
          address: string | null
          address_en: string | null
          business_hours: string | null
          business_hours_en: string | null
          city: string | null
          country: string | null
          created_at: string
          email: string | null
          google_maps_url: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          address_en?: string | null
          business_hours?: string | null
          business_hours_en?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          google_maps_url?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          address_en?: string | null
          business_hours?: string | null
          business_hours_en?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          google_maps_url?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contact_message_events: {
        Row: {
          author_id: string | null
          author_name: string | null
          body: string | null
          created_at: string
          from_status: string | null
          id: string
          kind: string
          message_id: string
          to_status: string | null
          visible_to_client: boolean
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          body?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          kind: string
          message_id: string
          to_status?: string | null
          visible_to_client?: boolean
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          body?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          kind?: string
          message_id?: string
          to_status?: string | null
          visible_to_client?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "contact_message_events_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "contact_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          assigned_to: string | null
          created_at: string
          crm_next_action: string | null
          crm_next_action_at: string | null
          crm_notes: string | null
          crm_order: number
          crm_stage: Database["public"]["Enums"]["crm_stage"]
          crm_stage_updated_at: string | null
          crm_value_pen: number | null
          deleted_at: string | null
          email: string
          id: string
          is_read: boolean
          landing_page: string | null
          lead_score: number
          location_id: string | null
          message: string
          name: string
          phone: string | null
          quote_days: number | null
          quote_hours_per_day: number | null
          quote_rate_id: string | null
          quote_rate_name: string | null
          quote_subtotal: number | null
          quote_tax: number | null
          quote_tax_included: boolean | null
          quote_total: number | null
          quote_unit: string | null
          quote_unit_price: number | null
          referral_code: string | null
          segment: string | null
          sla_breached: boolean
          sla_first_response_at: string | null
          sla_first_response_due: string | null
          sla_policy_id: string | null
          sla_resolution_due: string | null
          status: string | null
          user_id: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          crm_next_action?: string | null
          crm_next_action_at?: string | null
          crm_notes?: string | null
          crm_order?: number
          crm_stage?: Database["public"]["Enums"]["crm_stage"]
          crm_stage_updated_at?: string | null
          crm_value_pen?: number | null
          deleted_at?: string | null
          email: string
          id?: string
          is_read?: boolean
          landing_page?: string | null
          lead_score?: number
          location_id?: string | null
          message: string
          name: string
          phone?: string | null
          quote_days?: number | null
          quote_hours_per_day?: number | null
          quote_rate_id?: string | null
          quote_rate_name?: string | null
          quote_subtotal?: number | null
          quote_tax?: number | null
          quote_tax_included?: boolean | null
          quote_total?: number | null
          quote_unit?: string | null
          quote_unit_price?: number | null
          referral_code?: string | null
          segment?: string | null
          sla_breached?: boolean
          sla_first_response_at?: string | null
          sla_first_response_due?: string | null
          sla_policy_id?: string | null
          sla_resolution_due?: string | null
          status?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          crm_next_action?: string | null
          crm_next_action_at?: string | null
          crm_notes?: string | null
          crm_order?: number
          crm_stage?: Database["public"]["Enums"]["crm_stage"]
          crm_stage_updated_at?: string | null
          crm_value_pen?: number | null
          deleted_at?: string | null
          email?: string
          id?: string
          is_read?: boolean
          landing_page?: string | null
          lead_score?: number
          location_id?: string | null
          message?: string
          name?: string
          phone?: string | null
          quote_days?: number | null
          quote_hours_per_day?: number | null
          quote_rate_id?: string | null
          quote_rate_name?: string | null
          quote_subtotal?: number | null
          quote_tax?: number | null
          quote_tax_included?: boolean | null
          quote_total?: number | null
          quote_unit?: string | null
          quote_unit_price?: number | null
          referral_code?: string | null
          segment?: string | null
          sla_breached?: boolean
          sla_first_response_at?: string | null
          sla_first_response_due?: string | null
          sla_policy_id?: string | null
          sla_resolution_due?: string | null
          status?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_messages_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_messages_sla_policy_id_fkey"
            columns: ["sla_policy_id"]
            isOneToOne: false
            referencedRelation: "sla_policies"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          service_slug: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          service_slug?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          service_slug?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          amount: number | null
          body: string
          code: string
          created_at: string
          currency: string
          customer_address: string | null
          customer_document: string | null
          customer_email: string | null
          customer_name: string
          id: string
          invoice_id: string | null
          notes: string | null
          quote_id: string | null
          sent_at: string | null
          service_slug: string | null
          sign_token: string
          signature_data_url: string | null
          signature_ip: string | null
          signature_user_agent: string | null
          signed_at: string | null
          status: string
          template_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          body: string
          code: string
          created_at?: string
          currency?: string
          customer_address?: string | null
          customer_document?: string | null
          customer_email?: string | null
          customer_name: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          quote_id?: string | null
          sent_at?: string | null
          service_slug?: string | null
          sign_token?: string
          signature_data_url?: string | null
          signature_ip?: string | null
          signature_user_agent?: string | null
          signed_at?: string | null
          status?: string
          template_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          body?: string
          code?: string
          created_at?: string
          currency?: string
          customer_address?: string | null
          customer_document?: string | null
          customer_email?: string | null
          customer_name?: string
          id?: string
          invoice_id?: string | null
          notes?: string | null
          quote_id?: string | null
          sent_at?: string | null
          service_slug?: string | null
          sign_token?: string
          signature_data_url?: string | null
          signature_ip?: string | null
          signature_user_agent?: string | null
          signed_at?: string | null
          status?: string
          template_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          checksum: string | null
          client_email: string | null
          created_at: string
          description: string | null
          doc_type: string
          entity_id: string | null
          entity_type: string | null
          expires_at: string | null
          file_name: string
          id: string
          is_current: boolean
          issued_at: string | null
          mime_type: string | null
          parent_id: string | null
          size_bytes: number | null
          storage_path: string
          supplier_id: string | null
          tags: string[] | null
          title: string
          updated_at: string
          uploaded_by: string | null
          version: number
          visibility: string
        }
        ComputedFields: never
        Insert: {
          checksum?: string | null
          client_email?: string | null
          created_at?: string
          description?: string | null
          doc_type?: string
          entity_id?: string | null
          entity_type?: string | null
          expires_at?: string | null
          file_name: string
          id?: string
          is_current?: boolean
          issued_at?: string | null
          mime_type?: string | null
          parent_id?: string | null
          size_bytes?: number | null
          storage_path: string
          supplier_id?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          uploaded_by?: string | null
          version?: number
          visibility?: string
        }
        Update: {
          checksum?: string | null
          client_email?: string | null
          created_at?: string
          description?: string | null
          doc_type?: string
          entity_id?: string | null
          entity_type?: string | null
          expires_at?: string | null
          file_name?: string
          id?: string
          is_current?: boolean
          issued_at?: string | null
          mime_type?: string | null
          parent_id?: string | null
          size_bytes?: number | null
          storage_path?: string
          supplier_id?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          uploaded_by?: string | null
          version?: number
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_certifications: {
        Row: {
          cert_number: string | null
          cert_type: string
          created_at: string
          employee_id: string
          expires_at: string | null
          file_url: string | null
          id: string
          issued_at: string | null
          issuer: string | null
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cert_number?: string | null
          cert_type: string
          created_at?: string
          employee_id: string
          expires_at?: string | null
          file_url?: string | null
          id?: string
          issued_at?: string | null
          issuer?: string | null
          notes?: string | null
          updated_at?: string
        }
        Update: {
          cert_number?: string | null
          cert_type?: string
          created_at?: string
          employee_id?: string
          expires_at?: string | null
          file_url?: string | null
          id?: string
          issued_at?: string | null
          issuer?: string | null
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_certifications_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_schedules: {
        Row: {
          created_at: string
          employee_id: string
          end_time: string
          id: string
          note: string | null
          start_time: string
          updated_at: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          employee_id: string
          end_time: string
          id?: string
          note?: string | null
          start_time: string
          updated_at?: string
          weekday: number
        }
        Update: {
          created_at?: string
          employee_id?: string
          end_time?: string
          id?: string
          note?: string | null
          start_time?: string
          updated_at?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_schedules_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      employees: {
        Row: {
          address: string | null
          birth_date: string | null
          branch_id: string | null
          code: string | null
          created_at: string
          currency: string | null
          document: string | null
          email: string | null
          emergency_contact: string | null
          full_name: string
          hire_date: string | null
          hourly_rate: number | null
          id: string
          location_id: string | null
          monthly_base: number | null
          notes: string | null
          phone: string | null
          photo_url: string | null
          role: string
          status: string
          termination_date: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          birth_date?: string | null
          branch_id?: string | null
          code?: string | null
          created_at?: string
          currency?: string | null
          document?: string | null
          email?: string | null
          emergency_contact?: string | null
          full_name: string
          hire_date?: string | null
          hourly_rate?: number | null
          id?: string
          location_id?: string | null
          monthly_base?: number | null
          notes?: string | null
          phone?: string | null
          photo_url?: string | null
          role?: string
          status?: string
          termination_date?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          birth_date?: string | null
          branch_id?: string | null
          code?: string | null
          created_at?: string
          currency?: string | null
          document?: string | null
          email?: string | null
          emergency_contact?: string | null
          full_name?: string
          hire_date?: string | null
          hourly_rate?: number | null
          id?: string
          location_id?: string | null
          monthly_base?: number | null
          notes?: string | null
          phone?: string | null
          photo_url?: string | null
          role?: string
          status?: string
          termination_date?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_bookings: {
        Row: {
          branch_id: string | null
          created_at: string
          created_by: string | null
          customer_email: string | null
          customer_name: string | null
          end_date: string
          equipment_id: string
          equipment_type: string
          id: string
          location_id: string | null
          notes: string | null
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          end_date: string
          equipment_id: string
          equipment_type: string
          id?: string
          location_id?: string | null
          notes?: string | null
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          branch_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          end_date?: string
          equipment_id?: string
          equipment_type?: string
          id?: string
          location_id?: string | null
          notes?: string | null
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "equipment_bookings_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_bookings_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_inspections: {
        Row: {
          created_at: string
          gps_lat: number | null
          gps_lng: number | null
          hours_meter: number | null
          id: string
          machinery_id: string | null
          moment: string
          notes: string | null
          odometer: number | null
          operator_id: string | null
          operator_name: string | null
          photo_url: string | null
          signature_url: string | null
          status: string
          template_id: string | null
          updated_at: string
          vehicle_id: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gps_lat?: number | null
          gps_lng?: number | null
          hours_meter?: number | null
          id?: string
          machinery_id?: string | null
          moment: string
          notes?: string | null
          odometer?: number | null
          operator_id?: string | null
          operator_name?: string | null
          photo_url?: string | null
          signature_url?: string | null
          status?: string
          template_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
          work_order_id?: string | null
        }
        Update: {
          created_at?: string
          gps_lat?: number | null
          gps_lng?: number | null
          hours_meter?: number | null
          id?: string
          machinery_id?: string | null
          moment?: string
          notes?: string | null
          odometer?: number | null
          operator_id?: string | null
          operator_name?: string | null
          photo_url?: string | null
          signature_url?: string | null
          status?: string
          template_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "equipment_inspections_machinery_id_fkey"
            columns: ["machinery_id"]
            isOneToOne: false
            referencedRelation: "machinery"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_inspections_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "inspection_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_inspections_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "equipment_inspections_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      equipment_maintenance: {
        Row: {
          created_at: string
          created_by: string | null
          end_date: string
          equipment_id: string
          equipment_type: string
          id: string
          notes: string | null
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_date: string
          equipment_id: string
          equipment_type: string
          id?: string
          notes?: string | null
          start_date: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_date?: string
          equipment_id?: string
          equipment_type?: string
          id?: string
          notes?: string | null
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      equipment_service_log: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          equipment_id: string
          equipment_type: string
          hours_added: number | null
          hours_at_service: number | null
          id: string
          notes: string | null
          performed_at: string
          performed_by: string | null
          service_type: string
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          equipment_id: string
          equipment_type: string
          hours_added?: number | null
          hours_at_service?: number | null
          id?: string
          notes?: string | null
          performed_at?: string
          performed_by?: string | null
          service_type: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          equipment_id?: string
          equipment_type?: string
          hours_added?: number | null
          hours_at_service?: number | null
          id?: string
          notes?: string | null
          performed_at?: string
          performed_by?: string | null
          service_type?: string
        }
        Relationships: []
      }
      error_log: {
        Row: {
          context: Json | null
          created_at: string
          id: string
          message: string
          resolved: boolean
          severity: string
          stack: string | null
          url: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          id?: string
          message: string
          resolved?: boolean
          severity?: string
          stack?: string | null
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          context?: Json | null
          created_at?: string
          id?: string
          message?: string
          resolved?: boolean
          severity?: string
          stack?: string | null
          url?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      excavator_rates: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          rate: number
          sort_order: number
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          rate: number
          sort_order?: number
          unit?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          rate?: number
          sort_order?: number
          unit?: string
          updated_at?: string
        }
        Relationships: []
      }
      framework_agreement_items: {
        Row: {
          agreement_id: string
          consumed_quantity: number
          created_at: string
          description: string
          id: string
          lead_time_days: number | null
          max_quantity: number | null
          min_quantity: number | null
          notes: string | null
          sku: string | null
          sort_order: number
          unit: string
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreement_id: string
          consumed_quantity?: number
          created_at?: string
          description: string
          id?: string
          lead_time_days?: number | null
          max_quantity?: number | null
          min_quantity?: number | null
          notes?: string | null
          sku?: string | null
          sort_order?: number
          unit?: string
          unit_price?: number
          updated_at?: string
        }
        Update: {
          agreement_id?: string
          consumed_quantity?: number
          created_at?: string
          description?: string
          id?: string
          lead_time_days?: number | null
          max_quantity?: number | null
          min_quantity?: number | null
          notes?: string | null
          sku?: string | null
          sort_order?: number
          unit?: string
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "framework_agreement_items_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "framework_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      framework_agreements: {
        Row: {
          branch_id: string | null
          category: string | null
          code: string
          consumed_amount: number
          created_at: string
          created_by: string | null
          currency: string
          delivery_terms: string | null
          end_date: string
          id: string
          max_amount: number | null
          min_amount: number | null
          notes: string | null
          payment_terms: string | null
          start_date: string
          status: string
          supplier_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          category?: string | null
          code: string
          consumed_amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          delivery_terms?: string | null
          end_date: string
          id?: string
          max_amount?: number | null
          min_amount?: number | null
          notes?: string | null
          payment_terms?: string | null
          start_date: string
          status?: string
          supplier_id: string
          title: string
          updated_at?: string
        }
        Update: {
          branch_id?: string | null
          category?: string | null
          code?: string
          consumed_amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          delivery_terms?: string | null
          end_date?: string
          id?: string
          max_amount?: number | null
          min_amount?: number | null
          notes?: string | null
          payment_terms?: string | null
          start_date?: string
          status?: string
          supplier_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "framework_agreements_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "framework_agreements_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      hero_content: {
        Row: {
          accident_free_hours: number | null
          active_projects_count: number | null
          background_image_url: string | null
          background_type: string | null
          badge_text: string | null
          badge_text_en: string | null
          clients_percentage: number | null
          created_at: string
          description: string | null
          description_en: string | null
          employees_count: number | null
          engineers_count: number | null
          helpers_count: number | null
          id: string
          overlay_color: string | null
          overlay_opacity: number | null
          projects_count: number | null
          subtitle: string
          subtitle_en: string | null
          technicians_count: number | null
          title: string
          title_en: string | null
          updated_at: string
          video_url: string | null
          years_count: number | null
        }
        ComputedFields: never
        Insert: {
          accident_free_hours?: number | null
          active_projects_count?: number | null
          background_image_url?: string | null
          background_type?: string | null
          badge_text?: string | null
          badge_text_en?: string | null
          clients_percentage?: number | null
          created_at?: string
          description?: string | null
          description_en?: string | null
          employees_count?: number | null
          engineers_count?: number | null
          helpers_count?: number | null
          id?: string
          overlay_color?: string | null
          overlay_opacity?: number | null
          projects_count?: number | null
          subtitle?: string
          subtitle_en?: string | null
          technicians_count?: number | null
          title?: string
          title_en?: string | null
          updated_at?: string
          video_url?: string | null
          years_count?: number | null
        }
        Update: {
          accident_free_hours?: number | null
          active_projects_count?: number | null
          background_image_url?: string | null
          background_type?: string | null
          badge_text?: string | null
          badge_text_en?: string | null
          clients_percentage?: number | null
          created_at?: string
          description?: string | null
          description_en?: string | null
          employees_count?: number | null
          engineers_count?: number | null
          helpers_count?: number | null
          id?: string
          overlay_color?: string | null
          overlay_opacity?: number | null
          projects_count?: number | null
          subtitle?: string
          subtitle_en?: string | null
          technicians_count?: number | null
          title?: string
          title_en?: string | null
          updated_at?: string
          video_url?: string | null
          years_count?: number | null
        }
        Relationships: []
      }
      home_sections: {
        Row: {
          button_label: string
          extra: NonNullable<Json>
          is_visible: boolean
          key: string
          sort_order: number
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          button_label?: string
          extra?: NonNullable<Json>
          is_visible?: boolean
          key: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Update: {
          button_label?: string
          extra?: NonNullable<Json>
          is_visible?: boolean
          key?: string
          sort_order?: number
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      inspection_responses: {
        Row: {
          created_at: string
          critical: boolean
          id: string
          inspection_id: string
          is_fail: boolean
          item_id: string | null
          label: string
          observation: string | null
          photo_url: string | null
          value: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critical?: boolean
          id?: string
          inspection_id: string
          is_fail?: boolean
          item_id?: string | null
          label: string
          observation?: string | null
          photo_url?: string | null
          value?: string | null
        }
        Update: {
          created_at?: string
          critical?: boolean
          id?: string
          inspection_id?: string
          is_fail?: boolean
          item_id?: string | null
          label?: string
          observation?: string | null
          photo_url?: string | null
          value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inspection_responses_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "equipment_inspections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inspection_responses_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inspection_template_items"
            referencedColumns: ["id"]
          },
        ]
      }
      inspection_template_items: {
        Row: {
          created_at: string
          critical: boolean
          id: string
          item_type: string
          label: string
          sort_order: number
          template_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critical?: boolean
          id?: string
          item_type?: string
          label: string
          sort_order?: number
          template_id: string
        }
        Update: {
          created_at?: string
          critical?: boolean
          id?: string
          item_type?: string
          label?: string
          sort_order?: number
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inspection_template_items_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "inspection_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      inspection_templates: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          equipment_type: string
          id: string
          moment: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          equipment_type: string
          id?: string
          moment: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          equipment_type?: string
          id?: string
          moment?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      invoice_items: {
        Row: {
          created_at: string
          description: string
          id: string
          invoice_id: string
          quantity: number
          sort_order: number
          total: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          invoice_id: string
          quantity?: number
          sort_order?: number
          total?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          invoice_id?: string
          quantity?: number
          sort_order?: number
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          invoice_id: string
          method: string
          notes: string | null
          paid_at: string
          reference: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id: string
          method?: string
          notes?: string | null
          paid_at?: string
          reference?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          invoice_id?: string
          method?: string
          notes?: string | null
          paid_at?: string
          reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount_paid: number
          booking_id: string | null
          branch_id: string | null
          code: string
          created_at: string
          created_by: string | null
          currency: string
          customer_address: string | null
          customer_email: string | null
          customer_name: string
          customer_tax_id: string | null
          due_date: string
          id: string
          issue_date: string
          notes: string | null
          paid_at: string | null
          sent_at: string | null
          status: string
          subtotal: number
          tax_amount: number
          tax_rate: number
          terms: string | null
          total: number
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          booking_id?: string | null
          branch_id?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_address?: string | null
          customer_email?: string | null
          customer_name: string
          customer_tax_id?: string | null
          due_date?: string
          id?: string
          issue_date?: string
          notes?: string | null
          paid_at?: string | null
          sent_at?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          terms?: string | null
          total?: number
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          amount_paid?: number
          booking_id?: string | null
          branch_id?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_address?: string | null
          customer_email?: string | null
          customer_name?: string
          customer_tax_id?: string | null
          due_date?: string
          id?: string
          issue_date?: string
          notes?: string | null
          paid_at?: string | null
          sent_at?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          terms?: string | null
          total?: number
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "equipment_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      job_applications: {
        Row: {
          assigned_to: string | null
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          phone: string
          position: string
          resume_url: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          phone: string
          position: string
          resume_url?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string
          position?: string
          resume_url?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      job_positions: {
        Row: {
          created_at: string
          department: string
          department_en: string | null
          description: string | null
          description_en: string | null
          id: string
          is_active: boolean | null
          location: string
          location_en: string | null
          location_id: string | null
          requirements: Json | null
          requirements_en: Json | null
          salary: string | null
          sort_order: number | null
          title: string
          title_en: string | null
          type: string
          type_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department: string
          department_en?: string | null
          description?: string | null
          description_en?: string | null
          id?: string
          is_active?: boolean | null
          location: string
          location_en?: string | null
          location_id?: string | null
          requirements?: Json | null
          requirements_en?: Json | null
          salary?: string | null
          sort_order?: number | null
          title: string
          title_en?: string | null
          type?: string
          type_en?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          department?: string
          department_en?: string | null
          description?: string | null
          description_en?: string | null
          id?: string
          is_active?: boolean | null
          location?: string
          location_en?: string | null
          location_id?: string | null
          requirements?: Json | null
          requirements_en?: Json | null
          salary?: string | null
          sort_order?: number | null
          title?: string
          title_en?: string | null
          type?: string
          type_en?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_positions_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_scoring_rules: {
        Row: {
          created_at: string
          event_type: string
          id: string
          is_active: boolean
          name: string
          points: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          is_active?: boolean
          name: string
          points?: number
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          is_active?: boolean
          name?: string
          points?: number
        }
        Relationships: []
      }
      leave_requests: {
        Row: {
          created_at: string
          days: number | null
          employee_id: string
          end_date: string
          id: string
          leave_type: string
          reason: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days?: number | null
          employee_id: string
          end_date: string
          id?: string
          leave_type?: string
          reason?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          days?: number | null
          employee_id?: string
          end_date?: string
          id?: string
          leave_type?: string
          reason?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      locations: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          email: string | null
          hours: string | null
          id: string
          is_active: boolean
          is_primary: boolean
          lat: number | null
          lng: number | null
          name: string
          phone: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          hours?: string | null
          id?: string
          is_active?: boolean
          is_primary?: boolean
          lat?: number | null
          lng?: number | null
          name: string
          phone?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          hours?: string | null
          id?: string
          is_active?: boolean
          is_primary?: boolean
          lat?: number | null
          lng?: number | null
          name?: string
          phone?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      loyalty_points: {
        Row: {
          booking_id: string | null
          created_at: string
          created_by: string | null
          customer_email: string
          id: string
          invoice_id: string | null
          points: number
          reason: string
          reference_amount: number | null
          referral_id: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_email: string
          id?: string
          invoice_id?: string | null
          points: number
          reason: string
          reference_amount?: number | null
          referral_id?: string | null
        }
        Update: {
          booking_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_email?: string
          id?: string
          invoice_id?: string | null
          points?: number
          reason?: string
          reference_amount?: number | null
          referral_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loyalty_points_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "equipment_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_points_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loyalty_points_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      loyalty_redemptions: {
        Row: {
          created_at: string
          customer_email: string
          customer_name: string | null
          id: string
          notes: string | null
          points_spent: number
          reward_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_email: string
          customer_name?: string | null
          id?: string
          notes?: string | null
          points_spent: number
          reward_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_email?: string
          customer_name?: string | null
          id?: string
          notes?: string | null
          points_spent?: number
          reward_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "loyalty_redemptions_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "loyalty_rewards"
            referencedColumns: ["id"]
          },
        ]
      }
      loyalty_rewards: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          points_required: number
          stock: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          points_required: number
          stock?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          points_required?: number
          stock?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      machinery: {
        Row: {
          branch_id: string | null
          brand: string | null
          category: string | null
          category_en: string | null
          created_at: string
          daily_rate: number | null
          deposit_amount: number | null
          description: string | null
          description_en: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_available: boolean | null
          is_featured: boolean
          is_marketplace: boolean
          location_id: string | null
          min_rental_days: number
          model: string | null
          name: string
          name_en: string | null
          next_service_hours: number | null
          price: string | null
          rental_terms: string | null
          service_interval_hours: number | null
          sort_order: number | null
          specs: Json | null
          updated_at: string
          usage_hours: number | null
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          brand?: string | null
          category?: string | null
          category_en?: string | null
          created_at?: string
          daily_rate?: number | null
          deposit_amount?: number | null
          description?: string | null
          description_en?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_available?: boolean | null
          is_featured?: boolean
          is_marketplace?: boolean
          location_id?: string | null
          min_rental_days?: number
          model?: string | null
          name: string
          name_en?: string | null
          next_service_hours?: number | null
          price?: string | null
          rental_terms?: string | null
          service_interval_hours?: number | null
          sort_order?: number | null
          specs?: Json | null
          updated_at?: string
          usage_hours?: number | null
        }
        Update: {
          branch_id?: string | null
          brand?: string | null
          category?: string | null
          category_en?: string | null
          created_at?: string
          daily_rate?: number | null
          deposit_amount?: number | null
          description?: string | null
          description_en?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_available?: boolean | null
          is_featured?: boolean
          is_marketplace?: boolean
          location_id?: string | null
          min_rental_days?: number
          model?: string | null
          name?: string
          name_en?: string | null
          next_service_hours?: number | null
          price?: string | null
          rental_terms?: string | null
          service_interval_hours?: number | null
          sort_order?: number | null
          specs?: Json | null
          updated_at?: string
          usage_hours?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "machinery_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "machinery_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaign_steps: {
        Row: {
          body: string
          campaign_id: string
          created_at: string
          delay_hours: number
          id: string
          step_order: number
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          campaign_id: string
          created_at?: string
          delay_hours?: number
          id?: string
          step_order?: number
          subject?: string | null
        }
        Update: {
          body?: string
          campaign_id?: string
          created_at?: string
          delay_hours?: number
          id?: string
          step_order?: number
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaign_steps_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          channel: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          segment_filter: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          segment_filter?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          segment_filter?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      marketing_enrollments: {
        Row: {
          campaign_id: string
          created_at: string
          current_step: number
          id: string
          lead_id: string
          next_send_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          current_step?: number
          id?: string
          lead_id: string
          next_send_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          current_step?: number
          id?: string
          lead_id?: string
          next_send_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_enrollments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_enrollments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "contact_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_replies: {
        Row: {
          author_id: string | null
          author_name: string | null
          author_role: string
          body: string
          created_at: string
          id: string
          is_internal: boolean
          message_id: string
          read_by_admin: boolean
          read_by_customer: boolean
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_name?: string | null
          author_role: string
          body: string
          created_at?: string
          id?: string
          is_internal?: boolean
          message_id: string
          read_by_admin?: boolean
          read_by_customer?: boolean
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          author_role?: string
          body?: string
          created_at?: string
          id?: string
          is_internal?: boolean
          message_id?: string
          read_by_admin?: boolean
          read_by_customer?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "message_replies_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "contact_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      navigation_links: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          is_active: boolean | null
          label: string
          label_en: string | null
          location: string
          path: string
          sort_order: number | null
          title: string | null
          title_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          label_en?: string | null
          location?: string
          path: string
          sort_order?: number | null
          title?: string | null
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          label_en?: string | null
          location?: string
          path?: string
          sort_order?: number | null
          title?: string | null
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          link: string | null
          message: string | null
          metadata: Json | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string | null
          metadata?: Json | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string | null
          metadata?: Json | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      organizations: {
        Row: {
          country: string | null
          created_at: string | null
          currency: string | null
          id: string
          is_active: boolean | null
          legal_name: string | null
          logo_url: string | null
          name: string
          tax_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          is_active?: boolean | null
          legal_name?: string | null
          logo_url?: string | null
          name: string
          tax_id?: string | null
          updated_at?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          is_active?: boolean | null
          legal_name?: string | null
          logo_url?: string | null
          name?: string
          tax_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      payroll_items: {
        Row: {
          base_pay: number | null
          bonuses: number | null
          created_at: string
          deductions: number | null
          employee_id: string
          hourly_rate: number | null
          hours_worked: number | null
          id: string
          net_pay: number | null
          notes: string | null
          payroll_run_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_pay?: number | null
          bonuses?: number | null
          created_at?: string
          deductions?: number | null
          employee_id: string
          hourly_rate?: number | null
          hours_worked?: number | null
          id?: string
          net_pay?: number | null
          notes?: string | null
          payroll_run_id: string
          updated_at?: string
        }
        Update: {
          base_pay?: number | null
          bonuses?: number | null
          created_at?: string
          deductions?: number | null
          employee_id?: string
          hourly_rate?: number | null
          hours_worked?: number | null
          id?: string
          net_pay?: number | null
          notes?: string | null
          payroll_run_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_items_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_items_payroll_run_id_fkey"
            columns: ["payroll_run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_runs: {
        Row: {
          created_at: string
          currency: string | null
          id: string
          notes: string | null
          period_month: number
          period_year: number
          processed_at: string | null
          processed_by: string | null
          status: string
          total_gross: number | null
          total_net: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          id?: string
          notes?: string | null
          period_month: number
          period_year: number
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          total_gross?: number | null
          total_net?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          id?: string
          notes?: string | null
          period_month?: number
          period_year?: number
          processed_at?: string | null
          processed_by?: string | null
          status?: string
          total_gross?: number | null
          total_net?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      pdf_settings: {
        Row: {
          address: string | null
          company_name: string
          created_at: string
          email: string | null
          footer_note: string | null
          id: string
          logo_url: string | null
          phone: string | null
          primary_color: string
          tagline: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          company_name?: string
          created_at?: string
          email?: string | null
          footer_note?: string | null
          id?: string
          logo_url?: string | null
          phone?: string | null
          primary_color?: string
          tagline?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          company_name?: string
          created_at?: string
          email?: string | null
          footer_note?: string | null
          id?: string
          logo_url?: string | null
          phone?: string | null
          primary_color?: string
          tagline?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      po_payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          method: string
          notes: string | null
          paid_at: string
          purchase_order_id: string
          reference: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          method?: string
          notes?: string | null
          paid_at?: string
          purchase_order_id: string
          reference?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          method?: string
          notes?: string | null
          paid_at?: string
          purchase_order_id?: string
          reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "po_payments_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      project_budgets: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          id: string
          notes: string | null
          planned_amount: number
          project_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          id?: string
          notes?: string | null
          planned_amount?: number
          project_id: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          id?: string
          notes?: string | null
          planned_amount?: number
          project_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_budgets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          branch_id: string | null
          category: string | null
          category_en: string | null
          challenge: string | null
          challenge_en: string | null
          client: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          description_en: string | null
          duration: string | null
          duration_en: string | null
          gallery_images: string[] | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_case_study: boolean
          is_featured: boolean | null
          location: string | null
          location_en: string | null
          metrics: NonNullable<Json>
          outcome: string | null
          outcome_en: string | null
          preview_token: string | null
          services_used: string[]
          slug: string | null
          solution: string | null
          solution_en: string | null
          sort_order: number | null
          title: string
          title_en: string | null
          updated_at: string
          year: number | null
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          category?: string | null
          category_en?: string | null
          challenge?: string | null
          challenge_en?: string | null
          client?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          description_en?: string | null
          duration?: string | null
          duration_en?: string | null
          gallery_images?: string[] | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_case_study?: boolean
          is_featured?: boolean | null
          location?: string | null
          location_en?: string | null
          metrics?: NonNullable<Json>
          outcome?: string | null
          outcome_en?: string | null
          preview_token?: string | null
          services_used?: string[]
          slug?: string | null
          solution?: string | null
          solution_en?: string | null
          sort_order?: number | null
          title: string
          title_en?: string | null
          updated_at?: string
          year?: number | null
        }
        Update: {
          branch_id?: string | null
          category?: string | null
          category_en?: string | null
          challenge?: string | null
          challenge_en?: string | null
          client?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          description_en?: string | null
          duration?: string | null
          duration_en?: string | null
          gallery_images?: string[] | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_case_study?: boolean
          is_featured?: boolean | null
          location?: string | null
          location_en?: string | null
          metrics?: NonNullable<Json>
          outcome?: string | null
          outcome_en?: string | null
          preview_token?: string | null
          services_used?: string[]
          slug?: string | null
          solution?: string | null
          solution_en?: string | null
          sort_order?: number | null
          title?: string
          title_en?: string | null
          updated_at?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_order_items: {
        Row: {
          created_at: string
          description: string
          framework_agreement_id: string | null
          framework_agreement_item_id: string | null
          id: string
          purchase_order_id: string
          quantity: number
          received_qty: number
          subtotal: number
          unit: string | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          framework_agreement_id?: string | null
          framework_agreement_item_id?: string | null
          id?: string
          purchase_order_id: string
          quantity?: number
          received_qty?: number
          subtotal?: number
          unit?: string | null
          unit_price?: number
        }
        Update: {
          created_at?: string
          description?: string
          framework_agreement_id?: string | null
          framework_agreement_item_id?: string | null
          id?: string
          purchase_order_id?: string
          quantity?: number
          received_qty?: number
          subtotal?: number
          unit?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_items_framework_agreement_id_fkey"
            columns: ["framework_agreement_id"]
            isOneToOne: false
            referencedRelation: "framework_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_framework_agreement_item_id_fkey"
            columns: ["framework_agreement_item_id"]
            isOneToOne: false
            referencedRelation: "framework_agreement_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          amount_paid: number
          approval_notes: string | null
          approved_at: string | null
          approved_by: string | null
          branch_id: string | null
          code: string
          created_at: string
          created_by: string | null
          currency: string
          delivered_at: string | null
          expected_at: string | null
          framework_agreement_id: string | null
          id: string
          notes: string | null
          payment_status: string
          payment_terms: string | null
          requisition_id: string | null
          status: string
          subtotal: number
          supplier_id: string | null
          tax: number
          title: string
          total: number
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          approval_notes?: string | null
          approved_at?: string | null
          approved_by?: string | null
          branch_id?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          currency?: string
          delivered_at?: string | null
          expected_at?: string | null
          framework_agreement_id?: string | null
          id?: string
          notes?: string | null
          payment_status?: string
          payment_terms?: string | null
          requisition_id?: string | null
          status?: string
          subtotal?: number
          supplier_id?: string | null
          tax?: number
          title: string
          total?: number
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          amount_paid?: number
          approval_notes?: string | null
          approved_at?: string | null
          approved_by?: string | null
          branch_id?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          delivered_at?: string | null
          expected_at?: string | null
          framework_agreement_id?: string | null
          id?: string
          notes?: string | null
          payment_status?: string
          payment_terms?: string | null
          requisition_id?: string | null
          status?: string
          subtotal?: number
          supplier_id?: string | null
          tax?: number
          title?: string
          total?: number
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_framework_agreement_id_fkey"
            columns: ["framework_agreement_id"]
            isOneToOne: false
            referencedRelation: "framework_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_pool_contributions: {
        Row: {
          branch_id: string | null
          created_at: string
          id: string
          notes: string | null
          pool_id: string
          pool_item_id: string
          quantity: number
          requested_by: string | null
          requisition_id: string | null
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          pool_id: string
          pool_item_id: string
          quantity: number
          requested_by?: string | null
          requisition_id?: string | null
        }
        Update: {
          branch_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          pool_id?: string
          pool_item_id?: string
          quantity?: number
          requested_by?: string | null
          requisition_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_pool_contributions_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_pool_contributions_pool_id_fkey"
            columns: ["pool_id"]
            isOneToOne: false
            referencedRelation: "purchase_pools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_pool_contributions_pool_item_id_fkey"
            columns: ["pool_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_pool_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_pool_contributions_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_pool_items: {
        Row: {
          created_at: string
          description: string
          id: string
          pool_id: string
          sort_order: number
          specifications: string | null
          target_price: number | null
          total_quantity: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          pool_id: string
          sort_order?: number
          specifications?: string | null
          target_price?: number | null
          total_quantity?: number
          unit?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          pool_id?: string
          sort_order?: number
          specifications?: string | null
          target_price?: number | null
          total_quantity?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_pool_items_pool_id_fkey"
            columns: ["pool_id"]
            isOneToOne: false
            referencedRelation: "purchase_pools"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_pools: {
        Row: {
          category: string | null
          code: string
          created_at: string
          created_by: string | null
          currency: string
          deadline: string | null
          id: string
          notes: string | null
          rfq_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          deadline?: string | null
          id?: string
          notes?: string | null
          rfq_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          deadline?: string | null
          id?: string
          notes?: string | null
          rfq_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_pools_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_reception_items: {
        Row: {
          id: string
          notes: string | null
          po_item_id: string
          quantity: number
          reception_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          notes?: string | null
          po_item_id: string
          quantity?: number
          reception_id: string
        }
        Update: {
          id?: string
          notes?: string | null
          po_item_id?: string
          quantity?: number
          reception_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_reception_items_po_item_id_fkey"
            columns: ["po_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_reception_items_reception_id_fkey"
            columns: ["reception_id"]
            isOneToOne: false
            referencedRelation: "purchase_receptions"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_receptions: {
        Row: {
          created_at: string
          created_by: string | null
          delivery_note: string | null
          id: string
          notes: string | null
          purchase_order_id: string
          received_at: string
          received_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          delivery_note?: string | null
          id?: string
          notes?: string | null
          purchase_order_id: string
          received_at?: string
          received_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delivery_note?: string | null
          id?: string
          notes?: string | null
          purchase_order_id?: string
          received_at?: string
          received_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_receptions_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limits: {
        Row: {
          bucket: string
          created_at: string
          id: string
          identifier: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          created_at?: string
          id?: string
          identifier: string
        }
        Update: {
          bucket?: string
          created_at?: string
          id?: string
          identifier?: string
        }
        Relationships: []
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          code_used: string
          contact_message_id: string | null
          converted_at: string | null
          created_at: string
          id: string
          referred_email: string | null
          referred_user_id: string | null
          referrer_user_id: string
          reward_note: string | null
          source: string | null
          status: Database["public"]["Enums"]["referral_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code_used: string
          contact_message_id?: string | null
          converted_at?: string | null
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_user_id: string
          reward_note?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["referral_status"]
          updated_at?: string
        }
        Update: {
          code_used?: string
          contact_message_id?: string | null
          converted_at?: string | null
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_user_id?: string | null
          referrer_user_id?: string
          reward_note?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["referral_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_contact_message_id_fkey"
            columns: ["contact_message_id"]
            isOneToOne: false
            referencedRelation: "contact_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      reminder_templates: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          key: string
          message: string
          name: string
          offset_hours: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          key: string
          message: string
          name: string
          offset_hours?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          key?: string
          message?: string
          name?: string
          offset_hours?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      requisition_items: {
        Row: {
          created_at: string
          description: string
          id: string
          notes: string | null
          quantity: number
          requisition_id: string
          unit: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          notes?: string | null
          quantity?: number
          requisition_id: string
          unit?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          notes?: string | null
          quantity?: number
          requisition_id?: string
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "requisition_items_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      requisitions: {
        Row: {
          code: string
          converted_po_id: string | null
          created_at: string
          id: string
          notes: string | null
          requester_id: string | null
          requester_name: string | null
          status: string
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          converted_po_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          requester_id?: string | null
          requester_name?: string | null
          status?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          code?: string
          converted_po_id?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          requester_id?: string | null
          requester_name?: string | null
          status?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "requisitions_converted_po_id_fkey"
            columns: ["converted_po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requisitions_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      response_templates: {
        Row: {
          body: string
          category: string
          created_at: string
          id: string
          name: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string
          created_at?: string
          id?: string
          name: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          created_at?: string
          id?: string
          name?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rfq_auction_bids: {
        Row: {
          amount: number
          created_at: string
          delivery_days: number | null
          id: string
          invitation_id: string
          ip: string | null
          notes: string | null
          rfq_id: string
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          delivery_days?: number | null
          id?: string
          invitation_id: string
          ip?: string | null
          notes?: string | null
          rfq_id: string
          supplier_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          delivery_days?: number | null
          id?: string
          invitation_id?: string
          ip?: string | null
          notes?: string | null
          rfq_id?: string
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfq_auction_bids_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "rfq_invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_auction_bids_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_auction_bids_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      rfq_invitations: {
        Row: {
          access_token: string
          created_at: string
          id: string
          rfq_id: string
          sent_at: string | null
          status: string
          supplier_id: string
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          created_at?: string
          id?: string
          rfq_id: string
          sent_at?: string | null
          status?: string
          supplier_id: string
          viewed_at?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string
          id?: string
          rfq_id?: string
          sent_at?: string | null
          status?: string
          supplier_id?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rfq_invitations_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_invitations_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      rfq_items: {
        Row: {
          created_at: string
          description: string
          id: string
          quantity: number
          rfq_id: string
          sort_order: number
          specifications: string | null
          unit: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          quantity?: number
          rfq_id: string
          sort_order?: number
          specifications?: string | null
          unit?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          quantity?: number
          rfq_id?: string
          sort_order?: number
          specifications?: string | null
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rfq_items_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
        ]
      }
      rfq_responses: {
        Row: {
          created_at: string
          currency: string
          delivery_days: number | null
          id: string
          invitation_id: string | null
          items_json: NonNullable<Json>
          notes: string | null
          payment_terms: string | null
          rfq_id: string
          status: string
          submitted_at: string
          submitted_ip: string | null
          supplier_id: string
          total_amount: number
          updated_at: string
          validity_days: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          delivery_days?: number | null
          id?: string
          invitation_id?: string | null
          items_json?: NonNullable<Json>
          notes?: string | null
          payment_terms?: string | null
          rfq_id: string
          status?: string
          submitted_at?: string
          submitted_ip?: string | null
          supplier_id: string
          total_amount?: number
          updated_at?: string
          validity_days?: number | null
        }
        Update: {
          created_at?: string
          currency?: string
          delivery_days?: number | null
          id?: string
          invitation_id?: string | null
          items_json?: NonNullable<Json>
          notes?: string | null
          payment_terms?: string | null
          rfq_id?: string
          status?: string
          submitted_at?: string
          submitted_ip?: string | null
          supplier_id?: string
          total_amount?: number
          updated_at?: string
          validity_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rfq_responses_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "rfq_invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_responses_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_responses_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      rfqs: {
        Row: {
          auction_closed_at: string | null
          auction_enabled: boolean
          auction_end_at: string | null
          auction_min_decrement: number
          auction_start_at: string | null
          auction_starting_price: number | null
          awarded_response_id: string | null
          branch_id: string | null
          category: string | null
          code: string
          created_at: string
          created_by: string | null
          currency: string
          deadline: string | null
          description: string | null
          id: string
          notes: string | null
          status: string
          title: string
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          auction_closed_at?: string | null
          auction_enabled?: boolean
          auction_end_at?: string | null
          auction_min_decrement?: number
          auction_start_at?: string | null
          auction_starting_price?: number | null
          awarded_response_id?: string | null
          branch_id?: string | null
          category?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          deadline?: string | null
          description?: string | null
          id?: string
          notes?: string | null
          status?: string
          title: string
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          auction_closed_at?: string | null
          auction_enabled?: boolean
          auction_end_at?: string | null
          auction_min_decrement?: number
          auction_start_at?: string | null
          auction_starting_price?: number | null
          awarded_response_id?: string | null
          branch_id?: string | null
          category?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          deadline?: string | null
          description?: string | null
          id?: string
          notes?: string | null
          status?: string
          title?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rfqs_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfqs_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          can_approve: boolean
          can_create: boolean
          can_delete: boolean
          can_edit: boolean
          can_view: boolean
          created_at: string
          id: string
          module: string
          role: Database["public"]["Enums"]["app_role"]
          scope: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          can_approve?: boolean
          can_create?: boolean
          can_delete?: boolean
          can_edit?: boolean
          can_view?: boolean
          created_at?: string
          id?: string
          module: string
          role: Database["public"]["Enums"]["app_role"]
          scope?: string
          updated_at?: string
        }
        Update: {
          can_approve?: boolean
          can_create?: boolean
          can_delete?: boolean
          can_edit?: boolean
          can_view?: boolean
          created_at?: string
          id?: string
          module?: string
          role?: Database["public"]["Enums"]["app_role"]
          scope?: string
          updated_at?: string
        }
        Relationships: []
      }
      saved_reports: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          is_shared: boolean
          name: string
          source: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_shared?: boolean
          name: string
          source: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_shared?: boolean
          name?: string
          source?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string
          description: string | null
          description_en: string | null
          features: string[] | null
          features_en: string[] | null
          icon: string
          id: string
          image_url: string | null
          is_active: boolean | null
          sort_order: number | null
          title: string
          title_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          description_en?: string | null
          features?: string[] | null
          features_en?: string[] | null
          icon?: string
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          sort_order?: number | null
          title: string
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_en?: string | null
          features?: string[] | null
          features_en?: string[] | null
          icon?: string
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          sort_order?: number | null
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          certifications: NonNullable<Json>
          certifications_visible: boolean
          company_name: string | null
          created_at: string
          excavator_prices_include_igv: boolean
          favicon_url: string | null
          footer_copyright: string | null
          footer_copyright_en: string | null
          footer_description: string | null
          footer_description_en: string | null
          footer_logo_url: string | null
          footer_logo_url_dark: string | null
          id: string
          logo_url: string | null
          logo_url_dark: string | null
          preloader_duration_ms: number
          preloader_logo_url: string | null
          preloader_text: string | null
          privacy_content: string | null
          privacy_updated_at: string | null
          site_url: string | null
          tagline: string | null
          tagline_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certifications?: NonNullable<Json>
          certifications_visible?: boolean
          company_name?: string | null
          created_at?: string
          excavator_prices_include_igv?: boolean
          favicon_url?: string | null
          footer_copyright?: string | null
          footer_copyright_en?: string | null
          footer_description?: string | null
          footer_description_en?: string | null
          footer_logo_url?: string | null
          footer_logo_url_dark?: string | null
          id?: string
          logo_url?: string | null
          logo_url_dark?: string | null
          preloader_duration_ms?: number
          preloader_logo_url?: string | null
          preloader_text?: string | null
          privacy_content?: string | null
          privacy_updated_at?: string | null
          site_url?: string | null
          tagline?: string | null
          tagline_en?: string | null
          updated_at?: string
        }
        Update: {
          certifications?: NonNullable<Json>
          certifications_visible?: boolean
          company_name?: string | null
          created_at?: string
          excavator_prices_include_igv?: boolean
          favicon_url?: string | null
          footer_copyright?: string | null
          footer_copyright_en?: string | null
          footer_description?: string | null
          footer_description_en?: string | null
          footer_logo_url?: string | null
          footer_logo_url_dark?: string | null
          id?: string
          logo_url?: string | null
          logo_url_dark?: string | null
          preloader_duration_ms?: number
          preloader_logo_url?: string | null
          preloader_text?: string | null
          privacy_content?: string | null
          privacy_updated_at?: string | null
          site_url?: string | null
          tagline?: string | null
          tagline_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      sla_policies: {
        Row: {
          business_hours_only: boolean
          created_at: string
          description: string | null
          first_response_minutes: number
          id: string
          is_active: boolean
          name: string
          priority: string | null
          resolution_minutes: number
          sort_order: number
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_hours_only?: boolean
          created_at?: string
          description?: string | null
          first_response_minutes?: number
          id?: string
          is_active?: boolean
          name: string
          priority?: string | null
          resolution_minutes?: number
          sort_order?: number
          target_type: string
          updated_at?: string
        }
        Update: {
          business_hours_only?: boolean
          created_at?: string
          description?: string | null
          first_response_minutes?: number
          id?: string
          is_active?: boolean
          name?: string
          priority?: string | null
          resolution_minutes?: number
          sort_order?: number
          target_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          is_active: boolean | null
          platform: string
          sort_order: number | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          platform: string
          sort_order?: number | null
          url: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          platform?: string
          sort_order?: number | null
          url?: string
        }
        Relationships: []
      }
      status_components: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_visible: boolean
          name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_visible?: boolean
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_visible?: boolean
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      status_incident_updates: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          incident_id: string
          message: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          incident_id: string
          message: string
          status: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          incident_id?: string
          message?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "status_incident_updates_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "status_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      status_incidents: {
        Row: {
          affected_components: string[] | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_public: boolean
          is_scheduled: boolean
          resolved_at: string | null
          scheduled_end: string | null
          scheduled_start: string | null
          severity: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affected_components?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean
          is_scheduled?: boolean
          resolved_at?: string | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          severity?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          affected_components?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean
          is_scheduled?: boolean
          resolved_at?: string | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          severity?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      stock_items: {
        Row: {
          branch_id: string | null
          created_at: string
          current_qty: number
          id: string
          is_active: boolean
          location: string | null
          min_qty: number
          name: string
          notes: string | null
          sku: string | null
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          created_at?: string
          current_qty?: number
          id?: string
          is_active?: boolean
          location?: string | null
          min_qty?: number
          name: string
          notes?: string | null
          sku?: string | null
          unit?: string
          updated_at?: string
        }
        Update: {
          branch_id?: string | null
          created_at?: string
          current_qty?: number
          id?: string
          is_active?: boolean
          location?: string | null
          min_qty?: number
          name?: string
          notes?: string | null
          sku?: string | null
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_items_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          movement_type: string
          notes: string | null
          po_id: string | null
          quantity: number
          reference: string | null
          stock_item_id: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type: string
          notes?: string | null
          po_id?: string | null
          quantity: number
          reference?: string | null
          stock_item_id: string
          work_order_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type?: string
          notes?: string | null
          po_id?: string | null
          quantity?: number
          reference?: string | null
          stock_item_id?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_stock_item_id_fkey"
            columns: ["stock_item_id"]
            isOneToOne: false
            referencedRelation: "stock_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      subcontracts: {
        Row: {
          amount: number | null
          code: string
          created_at: string
          currency: string
          end_date: string | null
          id: string
          notes: string | null
          payment_terms: string | null
          scope: string | null
          start_date: string | null
          status: string
          supplier_id: string
          title: string
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          code: string
          created_at?: string
          currency?: string
          end_date?: string | null
          id?: string
          notes?: string | null
          payment_terms?: string | null
          scope?: string | null
          start_date?: string | null
          status?: string
          supplier_id: string
          title: string
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          amount?: number | null
          code?: string
          created_at?: string
          currency?: string
          end_date?: string | null
          id?: string
          notes?: string | null
          payment_terms?: string | null
          scope?: string | null
          start_date?: string | null
          status?: string
          supplier_id?: string
          title?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subcontracts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subcontracts_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_badge_awards: {
        Row: {
          awarded_at: string
          badge_id: string
          created_at: string
          id: string
          notes: string | null
          supplier_id: string
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          badge_id: string
          created_at?: string
          id?: string
          notes?: string | null
          supplier_id: string
        }
        Update: {
          awarded_at?: string
          badge_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          supplier_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_badge_awards_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "supplier_badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_badge_awards_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_badges: {
        Row: {
          code: string
          color: string | null
          created_at: string
          criteria: NonNullable<Json>
          description: string | null
          icon: string | null
          id: string
          is_active: boolean
          name: string
          points: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          color?: string | null
          created_at?: string
          criteria?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
          points?: number
          updated_at?: string
        }
        Update: {
          code?: string
          color?: string | null
          created_at?: string
          criteria?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
          points?: number
          updated_at?: string
        }
        Relationships: []
      }
      supplier_certifications: {
        Row: {
          cert_number: string | null
          cert_type: string
          created_at: string
          expires_at: string | null
          file_url: string | null
          id: string
          issued_at: string | null
          issuer: string | null
          notes: string | null
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cert_number?: string | null
          cert_type: string
          created_at?: string
          expires_at?: string | null
          file_url?: string | null
          id?: string
          issued_at?: string | null
          issuer?: string | null
          notes?: string | null
          supplier_id: string
          updated_at?: string
        }
        Update: {
          cert_number?: string | null
          cert_type?: string
          created_at?: string
          expires_at?: string | null
          file_url?: string | null
          id?: string
          issued_at?: string | null
          issuer?: string | null
          notes?: string | null
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_certifications_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_evaluations: {
        Row: {
          comments: string | null
          communication_score: number
          created_at: string
          evaluated_at: string
          evaluated_by: string | null
          id: string
          overall_score: number | null
          project_id: string | null
          project_name: string | null
          punctuality_score: number
          quality_score: number
          safety_score: number
          subcontract_id: string | null
          supplier_id: string
          updated_at: string
          would_rehire: boolean
        }
        ComputedFields: never
        Insert: {
          comments?: string | null
          communication_score: number
          created_at?: string
          evaluated_at?: string
          evaluated_by?: string | null
          id?: string
          overall_score?: never
          project_id?: string | null
          project_name?: string | null
          punctuality_score: number
          quality_score: number
          safety_score: number
          subcontract_id?: string | null
          supplier_id: string
          updated_at?: string
          would_rehire?: boolean
        }
        Update: {
          comments?: string | null
          communication_score?: number
          created_at?: string
          evaluated_at?: string
          evaluated_by?: string | null
          id?: string
          overall_score?: never
          project_id?: string | null
          project_name?: string | null
          punctuality_score?: number
          quality_score?: number
          safety_score?: number
          subcontract_id?: string | null
          supplier_id?: string
          updated_at?: string
          would_rehire?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "supplier_evaluations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_evaluations_subcontract_id_fkey"
            columns: ["subcontract_id"]
            isOneToOne: false
            referencedRelation: "subcontracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_evaluations_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          address: string | null
          category: string | null
          contact_name: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          rating: number | null
          ruc: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          category?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          rating?: number | null
          ruc?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          category?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          rating?: number | null
          ruc?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      team_stats: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          is_active: boolean | null
          label: string
          label_en: string | null
          sort_order: number | null
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          label: string
          label_en?: string | null
          sort_order?: number | null
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          label?: string
          label_en?: string | null
          sort_order?: number | null
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          avatar_url: string | null
          booking_id: string | null
          company: string
          company_en: string | null
          content: string
          content_en: string | null
          created_at: string
          id: string
          is_active: boolean | null
          name: string
          rating: number
          role: string
          role_en: string | null
          sort_order: number | null
          status: string
          submitted_by_email: string | null
          updated_at: string
          user_id: string | null
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          booking_id?: string | null
          company: string
          company_en?: string | null
          content: string
          content_en?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name: string
          rating?: number
          role: string
          role_en?: string | null
          sort_order?: number | null
          status?: string
          submitted_by_email?: string | null
          updated_at?: string
          user_id?: string | null
          verified?: boolean
        }
        Update: {
          avatar_url?: string | null
          booking_id?: string | null
          company?: string
          company_en?: string | null
          content?: string
          content_en?: string | null
          created_at?: string
          id?: string
          is_active?: boolean | null
          name?: string
          rating?: number
          role?: string
          role_en?: string | null
          sort_order?: number | null
          status?: string
          submitted_by_email?: string | null
          updated_at?: string
          user_id?: string | null
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "testimonials_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "equipment_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      time_entries: {
        Row: {
          approved: boolean
          approved_at: string | null
          approved_by: string | null
          check_in: string | null
          check_in_lat: number | null
          check_in_lng: number | null
          check_out: string | null
          check_out_lat: number | null
          check_out_lng: number | null
          created_at: string
          employee_id: string
          entry_date: string
          hours: number | null
          id: string
          notes: string | null
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          check_in?: string | null
          check_in_lat?: number | null
          check_in_lng?: number | null
          check_out?: string | null
          check_out_lat?: number | null
          check_out_lng?: number | null
          created_at?: string
          employee_id: string
          entry_date?: string
          hours?: number | null
          id?: string
          notes?: string | null
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          check_in?: string | null
          check_in_lat?: number | null
          check_in_lng?: number | null
          check_out?: string | null
          check_out_lat?: number | null
          check_out_lng?: number | null
          created_at?: string
          employee_id?: string
          entry_date?: string
          hours?: number | null
          id?: string
          notes?: string | null
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      user_branches: {
        Row: {
          branch_id: string
          created_at: string | null
          id: string
          is_primary: boolean | null
          role_in_branch: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          branch_id: string
          created_at?: string | null
          id?: string
          is_primary?: boolean | null
          role_in_branch?: string | null
          user_id: string
        }
        Update: {
          branch_id?: string
          created_at?: string | null
          id?: string
          is_primary?: boolean | null
          role_in_branch?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_branches_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          branch_id: string | null
          brand: string | null
          category: string | null
          category_en: string | null
          created_at: string
          daily_rate: number | null
          deposit_amount: number | null
          description: string | null
          description_en: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_available: boolean | null
          is_featured: boolean
          is_marketplace: boolean
          location_id: string | null
          min_rental_days: number
          model: string | null
          name: string
          name_en: string | null
          next_service_hours: number | null
          price: string | null
          rental_terms: string | null
          service_interval_hours: number | null
          sort_order: number | null
          specs: Json | null
          updated_at: string
          usage_hours: number | null
        }
        ComputedFields: never
        Insert: {
          branch_id?: string | null
          brand?: string | null
          category?: string | null
          category_en?: string | null
          created_at?: string
          daily_rate?: number | null
          deposit_amount?: number | null
          description?: string | null
          description_en?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_available?: boolean | null
          is_featured?: boolean
          is_marketplace?: boolean
          location_id?: string | null
          min_rental_days?: number
          model?: string | null
          name: string
          name_en?: string | null
          next_service_hours?: number | null
          price?: string | null
          rental_terms?: string | null
          service_interval_hours?: number | null
          sort_order?: number | null
          specs?: Json | null
          updated_at?: string
          usage_hours?: number | null
        }
        Update: {
          branch_id?: string | null
          brand?: string | null
          category?: string | null
          category_en?: string | null
          created_at?: string
          daily_rate?: number | null
          deposit_amount?: number | null
          description?: string | null
          description_en?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_available?: boolean | null
          is_featured?: boolean
          is_marketplace?: boolean
          location_id?: string | null
          min_rental_days?: number
          model?: string | null
          name?: string
          name_en?: string | null
          next_service_hours?: number | null
          price?: string | null
          rental_terms?: string | null
          service_interval_hours?: number | null
          sort_order?: number | null
          specs?: Json | null
          updated_at?: string
          usage_hours?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_deliveries: {
        Row: {
          created_at: string
          event: string
          id: string
          ok: boolean
          payload: NonNullable<Json>
          response: string | null
          status_code: number | null
          webhook_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event: string
          id?: string
          ok?: boolean
          payload: NonNullable<Json>
          response?: string | null
          status_code?: number | null
          webhook_id: string
        }
        Update: {
          created_at?: string
          event?: string
          id?: string
          ok?: boolean
          payload?: NonNullable<Json>
          response?: string | null
          status_code?: number | null
          webhook_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_deliveries_webhook_id_fkey"
            columns: ["webhook_id"]
            isOneToOne: false
            referencedRelation: "webhooks"
            referencedColumns: ["id"]
          },
        ]
      }
      webhooks: {
        Row: {
          created_at: string
          events: string[]
          id: string
          is_active: boolean
          name: string
          secret: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          events?: string[]
          id?: string
          is_active?: boolean
          name: string
          secret?: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          events?: string[]
          id?: string
          is_active?: boolean
          name?: string
          secret?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      whatsapp_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          key: string
          label: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          key: string
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          key?: string
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      work_order_incidents: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          lat: number | null
          lng: number | null
          photo_url: string | null
          reported_by: string | null
          resolved_at: string | null
          severity: string
          status: string
          title: string
          updated_at: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          lat?: number | null
          lng?: number | null
          photo_url?: string | null
          reported_by?: string | null
          resolved_at?: string | null
          severity?: string
          status?: string
          title: string
          updated_at?: string
          work_order_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          lat?: number | null
          lng?: number | null
          photo_url?: string | null
          reported_by?: string | null
          resolved_at?: string | null
          severity?: string
          status?: string
          title?: string
          updated_at?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_incidents_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_material_reservations: {
        Row: {
          consumed_at: string | null
          created_at: string
          id: string
          notes: string | null
          quantity: number
          requested_by: string | null
          status: string
          stock_item_id: string
          updated_at: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          quantity: number
          requested_by?: string | null
          status?: string
          stock_item_id: string
          updated_at?: string
          work_order_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          quantity?: number
          requested_by?: string | null
          status?: string
          stock_item_id?: string
          updated_at?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_material_reservations_stock_item_id_fkey"
            columns: ["stock_item_id"]
            isOneToOne: false
            referencedRelation: "stock_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_material_reservations_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_photos: {
        Row: {
          caption: string | null
          created_at: string
          id: string
          kind: string
          lat: number | null
          lng: number | null
          storage_path: string
          uploaded_by: string | null
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          id?: string
          kind?: string
          lat?: number | null
          lng?: number | null
          storage_path: string
          uploaded_by?: string | null
          work_order_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          id?: string
          kind?: string
          lat?: number | null
          lng?: number | null
          storage_path?: string
          uploaded_by?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_photos_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_orders: {
        Row: {
          actual_cost: number | null
          assigned_to: string | null
          assigned_vehicle_id: string | null
          branch_id: string | null
          checklist: NonNullable<Json>
          client_signature_at: string | null
          client_signature_name: string | null
          client_signature_url: string | null
          code: string
          completed_at: string | null
          completion_lat: number | null
          completion_lng: number | null
          created_at: string
          created_by: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          description: string | null
          equipment_id: string | null
          equipment_type: string | null
          estimated_cost: number | null
          id: string
          notes: string | null
          priority: string
          project_id: string | null
          route_eta_minutes: number | null
          route_order: number | null
          scheduled_end: string | null
          scheduled_start: string | null
          site_address: string | null
          site_lat: number | null
          site_lng: number | null
          sla_breached: boolean
          sla_first_response_at: string | null
          sla_first_response_due: string | null
          sla_policy_id: string | null
          sla_resolution_due: string | null
          source_id: string | null
          source_type: string | null
          started_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          assigned_to?: string | null
          assigned_vehicle_id?: string | null
          branch_id?: string | null
          checklist?: NonNullable<Json>
          client_signature_at?: string | null
          client_signature_name?: string | null
          client_signature_url?: string | null
          code?: string
          completed_at?: string | null
          completion_lat?: number | null
          completion_lng?: number | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          description?: string | null
          equipment_id?: string | null
          equipment_type?: string | null
          estimated_cost?: number | null
          id?: string
          notes?: string | null
          priority?: string
          project_id?: string | null
          route_eta_minutes?: number | null
          route_order?: number | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          site_address?: string | null
          site_lat?: number | null
          site_lng?: number | null
          sla_breached?: boolean
          sla_first_response_at?: string | null
          sla_first_response_due?: string | null
          sla_policy_id?: string | null
          sla_resolution_due?: string | null
          source_id?: string | null
          source_type?: string | null
          started_at?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          actual_cost?: number | null
          assigned_to?: string | null
          assigned_vehicle_id?: string | null
          branch_id?: string | null
          checklist?: NonNullable<Json>
          client_signature_at?: string | null
          client_signature_name?: string | null
          client_signature_url?: string | null
          code?: string
          completed_at?: string | null
          completion_lat?: number | null
          completion_lng?: number | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          description?: string | null
          equipment_id?: string | null
          equipment_type?: string | null
          estimated_cost?: number | null
          id?: string
          notes?: string | null
          priority?: string
          project_id?: string | null
          route_eta_minutes?: number | null
          route_order?: number | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          site_address?: string | null
          site_lat?: number | null
          site_lng?: number | null
          sla_breached?: boolean
          sla_first_response_at?: string | null
          sla_first_response_due?: string | null
          sla_policy_id?: string | null
          sla_resolution_due?: string | null
          source_id?: string | null
          source_type?: string | null
          started_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_assigned_vehicle_id_fkey"
            columns: ["assigned_vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_sla_policy_id_fkey"
            columns: ["sla_policy_id"]
            isOneToOne: false
            referencedRelation: "sla_policies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      dw_monthly_sales: {
        Row: {
          invoice_count: number | null
          month: string | null
          total_invoiced: number | null
          total_paid: number | null
          total_pending: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      dw_top_clients: {
        Row: {
          customer_email: string | null
          customer_name: string | null
          invoice_count: number | null
          last_invoice_date: string | null
          total_paid: number | null
          total_revenue: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      dw_top_equipment: {
        Row: {
          booking_count: number | null
          equipment_id: string | null
          equipment_name: string | null
          equipment_type: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      marketplace_listings: {
        Row: {
          branch_id: string | null
          brand: string | null
          category: string | null
          daily_rate: number | null
          deposit_amount: number | null
          description: string | null
          description_en: string | null
          equipment_type: string | null
          id: string | null
          image_url: string | null
          is_featured: boolean | null
          location_id: string | null
          min_rental_days: number | null
          model: string | null
          name: string | null
          name_en: string | null
          price: string | null
          rental_terms: string | null
          sort_order: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      assign_dispatch_route: {
        Args: { _vehicle_id: string; _work_order_ids: string[] }
        Returns: undefined
      }
      auth_user_exists: { Args: { _user_id: string }; Returns: boolean }
      auto_invite_top_suppliers: {
        Args: { _limit?: number; _rfq_id: string }
        Returns: number
      }
      award_supplier_badges: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      can_join_channel: {
        Args: { _channel_id: string; _user_id: string }
        Returns: boolean
      }
      check_equipment_availability: {
        Args: {
          _end_date: string
          _equipment_id: string
          _equipment_type: string
          _start_date: string
        }
        Returns: boolean
      }
      check_rate_limit: {
        Args: {
          _bucket: string
          _identifier: string
          _max_requests: number
          _window_seconds: number
        }
        Returns: boolean
      }
      close_expired_auctions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      convert_pool_to_rfq: { Args: { _pool_id: string }; Returns: string }
      create_api_key: {
        Args: {
          _expires_at?: string
          _name: string
          _rate_limit?: number
          _scopes?: string[]
        }
        Returns: {
          id: string
          key_prefix: string
          raw_key: string
        }[]
      }
      generate_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_active_framework_agreements: {
        Args: { _supplier_id?: string }
        Returns: {
          code: string
          consumed_amount: number
          currency: string
          end_date: string
          id: string
          items_count: number
          max_amount: number
          supplier_id: string
          supplier_name: string
          title: string
          usage_pct: number
        }[]
      }
      get_auction_state: {
        Args: { _token: string }
        Returns: {
          auction_closed_at: string
          auction_enabled: boolean
          auction_end_at: string
          auction_min_decrement: number
          auction_start_at: string
          auction_starting_price: number
          best_overall: number
          code: string
          currency: string
          my_best: number
          my_rank: number
          rfq_id: string
          title: string
          total_bidders: number
        }[]
      }
      get_cash_forecast: {
        Args: Record<PropertyKey, never>
        Returns: {
          inflow: number
          net: number
          outflow: number
          week: string
        }[]
      }
      get_consolidated_pnl: {
        Args: { _from?: string; _to?: string }
        Returns: {
          branch_id: string
          branch_name: string
          invoiced: number
          labor_cost: number
          net: number
          organization_id: string
          organization_name: string
          paid: number
          purchase_cost: number
        }[]
      }
      get_contract_by_token: {
        Args: { _token: string }
        Returns: {
          amount: number
          body: string
          code: string
          currency: string
          customer_address: string
          customer_document: string
          customer_email: string
          customer_name: string
          id: string
          sent_at: string
          service_slug: string
          signature_data_url: string
          signed_at: string
          status: string
          title: string
        }[]
      }
      get_cross_sell: {
        Args: Record<PropertyKey, never>
        Returns: {
          pair_count: number
          service_a: string
          service_b: string
        }[]
      }
      get_customer_churn: {
        Args: Record<PropertyKey, never>
        Returns: {
          customer_email: string
          customer_name: string
          days_inactive: number
          last_activity: string
          total_orders: number
        }[]
      }
      get_demand_forecast: {
        Args: Record<PropertyKey, never>
        Returns: {
          bookings: number
          forecast_next: number
          month: string
          service: string
        }[]
      }
      get_dispatch_board: {
        Args: { _from: string; _to: string }
        Returns: {
          assigned_vehicle_id: string
          branch_id: string
          id: string
          priority: string
          route_eta_minutes: number
          route_order: number
          scheduled_end: string
          scheduled_start: string
          site_address: string
          site_lat: number
          site_lng: number
          status: string
          title: string
        }[]
      }
      get_equipment_availability: {
        Args: { _equipment_id: string; _equipment_type: string }
        Returns: {
          end_date: string
          id: string
          start_date: string
          status: string
        }[]
      }
      get_excavator_types: {
        Args: Record<PropertyKey, never>
        Returns: {
          description: string
          id: string
          name: string
          unit: string
        }[]
      }
      get_executive_kpis: {
        Args: { _from?: string; _to?: string }
        Returns: Json
      }
      get_expiring_documents: {
        Args: { _days?: number }
        Returns: {
          days_left: number
          doc_type: string
          expires_at: string
          id: string
          title: string
        }[]
      }
      get_loyalty_balance: {
        Args: { _email: string }
        Returns: {
          available: number
          earned: number
          spent: number
          tier: string
        }[]
      }
      get_maintenance_predictions: {
        Args: Record<PropertyKey, never>
        Returns: {
          hours_remaining: number
          machinery_id: string
          name: string
          next_service_hours: number
          risk: string
          usage_hours: number
        }[]
      }
      get_monthly_pnl: {
        Args: Record<PropertyKey, never>
        Returns: {
          invoiced: number
          labor_cost: number
          month: string
          net: number
          paid: number
          purchase_cost: number
        }[]
      }
      get_my_request_tracking: {
        Args: { _message_id: string }
        Returns: {
          body: string
          created_at: string
          from_status: string
          id: string
          kind: string
          to_status: string
        }[]
      }
      get_pending_supplier_evaluations: {
        Args: Record<PropertyKey, never>
        Returns: {
          days_overdue: number
          end_date: string
          subcontract_code: string
          subcontract_id: string
          subcontract_title: string
          supplier_id: string
          supplier_name: string
        }[]
      }
      get_pool_summary: {
        Args: { _pool_id: string }
        Returns: {
          branches_count: number
          contributions_count: number
          description: string
          pool_item_id: string
          total_quantity: number
          unit: string
        }[]
      }
      get_preview_blog_post: {
        Args: { _slug: string; _token: string }
        Returns: {
          author: string | null
          content: string
          content_en: string | null
          cover_image: string | null
          created_at: string
          deleted_at: string | null
          excerpt: string | null
          excerpt_en: string | null
          id: string
          preview_token: string | null
          published: boolean
          published_at: string | null
          slug: string
          tags: string[]
          title: string
          title_en: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "blog_posts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_preview_project: {
        Args: { _slug: string; _token: string }
        Returns: {
          branch_id: string | null
          category: string | null
          category_en: string | null
          challenge: string | null
          challenge_en: string | null
          client: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          description_en: string | null
          duration: string | null
          duration_en: string | null
          gallery_images: string[] | null
          id: string
          image_url: string | null
          is_active: boolean | null
          is_case_study: boolean
          is_featured: boolean | null
          location: string | null
          location_en: string | null
          metrics: NonNullable<Json>
          outcome: string | null
          outcome_en: string | null
          preview_token: string | null
          services_used: string[]
          slug: string | null
          solution: string | null
          solution_en: string | null
          sort_order: number | null
          title: string
          title_en: string | null
          updated_at: string
          year: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "projects"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_project_pnl: {
        Args: Record<PropertyKey, never>
        Returns: {
          invoiced_total: number
          labor_cost: number
          margin: number
          margin_pct: number
          materials_cost: number
          paid_total: number
          planned_total: number
          project_id: string
          project_title: string
          subcontract_cost: number
          total_cost: number
        }[]
      }
      get_rfq_by_token: {
        Args: { _token: string }
        Returns: {
          category: string
          code: string
          currency: string
          deadline: string
          description: string
          invitation_id: string
          items: Json
          rfq_id: string
          status: string
          supplier_id: string
          supplier_name: string
          title: string
        }[]
      }
      get_sla_metrics: {
        Args: { _days?: number }
        Returns: {
          avg_first_response_min: number
          avg_resolution_min: number
          breached: number
          compliance_pct: number
          on_time: number
          scope: string
          total: number
        }[]
      }
      get_supplier_gamification: {
        Args: { _supplier_id?: string }
        Returns: {
          badge_codes: string[]
          badges_count: number
          category: string
          evaluations_count: number
          points: number
          rank: number
          rating: number
          supplier_id: string
          supplier_name: string
          tier: string
        }[]
      }
      get_top_suppliers: {
        Args: { _category?: string; _limit?: number }
        Returns: {
          category: string
          email: string
          evaluations_count: number
          last_evaluated_at: string
          name: string
          rating: number
          supplier_id: string
          would_rehire_pct: number
        }[]
      }
      get_user_branches: { Args: { _user_id: string }; Returns: string[] }
      has_branch_access: {
        Args: { _branch_id: string; _user_id: string }
        Returns: boolean
      }
      has_permission: {
        Args: { _action: string; _module: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role_text: {
        Args: { _role: string; _user_id: string }
        Returns: boolean
      }
      is_admin_or_manager: { Args: { _user_id: string }; Returns: boolean }
      is_backend_caller: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_channel_member: {
        Args: { _channel_id: string; _user_id: string }
        Returns: boolean
      }
      notify_admins: {
        Args: {
          _link: string
          _message: string
          _metadata?: Json
          _title: string
          _type: string
        }
        Returns: undefined
      }
      notify_expiring_framework_agreements: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      notify_pending_supplier_evaluations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      pick_sla_policy: {
        Args: { _priority: string; _type: string }
        Returns: {
          business_hours_only: boolean
          created_at: string
          description: string | null
          first_response_minutes: number
          id: string
          is_active: boolean
          name: string
          priority: string | null
          resolution_minutes: number
          sort_order: number
          target_type: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "sla_policies"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      place_auction_bid: {
        Args: {
          _amount: number
          _delivery_days: number
          _ip: string
          _notes: string
          _token: string
        }
        Returns: string
      }
      recalc_inspection_status: {
        Args: { _inspection_id: string }
        Returns: undefined
      }
      sign_contract_with_token: {
        Args: {
          _ip: string
          _signature_data_url: string
          _token: string
          _ua: string
        }
        Returns: boolean
      }
      slugify: { Args: { input: string }; Returns: string }
      submit_rfq_response: {
        Args: {
          _currency: string
          _delivery_days: number
          _ip: string
          _items: Json
          _notes: string
          _payment_terms: string
          _token: string
          _total: number
          _validity_days: number
        }
        Returns: string
      }
      user_has_branch_access: {
        Args: { _branch_id: string; _user_id: string }
        Returns: boolean
      }
      verify_api_key: {
        Args: { _raw_key: string }
        Returns: {
          id: string
          owner_user_id: string
          rate_limit_per_min: number
          scopes: string[]
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "user"
        | "editor"
        | "viewer"
        | "client"
        | "manager"
        | "operator"
        | "supplier"
      crm_stage: "new" | "contacted" | "quoted" | "negotiation" | "won" | "lost"
      referral_status: "pending" | "registered" | "converted" | "rewarded"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "user",
        "editor",
        "viewer",
        "client",
        "manager",
        "operator",
        "supplier",
      ],
      crm_stage: ["new", "contacted", "quoted", "negotiation", "won", "lost"],
      referral_status: ["pending", "registered", "converted", "rewarded"],
    },
  },
} as const
