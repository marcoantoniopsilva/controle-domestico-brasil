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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          ip_address: string | null
          resource_id: string | null
          resource_type: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: string | null
          resource_id?: string | null
          resource_type?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      auto_search_results: {
        Row: {
          address: string
          area: number
          bathrooms: number
          bedrooms: number
          condo: number
          created_at: string
          fire_insurance: number
          id: string
          images: string[] | null
          iptu: number
          is_extracted: boolean
          is_furnished: string
          other_fees: number
          parking_spaces: number
          rent: number
          search_criteria: NonNullable<Json>
          search_query: string
          source_url: string
          title: string
          total_monthly_cost: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          area: number
          bathrooms?: number
          bedrooms?: number
          condo?: number
          created_at?: string
          fire_insurance?: number
          id?: string
          images?: string[] | null
          iptu?: number
          is_extracted?: boolean
          is_furnished?: string
          other_fees?: number
          parking_spaces?: number
          rent: number
          search_criteria?: NonNullable<Json>
          search_query: string
          source_url: string
          title: string
          total_monthly_cost: number
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          area?: number
          bathrooms?: number
          bedrooms?: number
          condo?: number
          created_at?: string
          fire_insurance?: number
          id?: string
          images?: string[] | null
          iptu?: number
          is_extracted?: boolean
          is_furnished?: string
          other_fees?: number
          parking_spaces?: number
          rent?: number
          search_criteria?: NonNullable<Json>
          search_query?: string
          source_url?: string
          title?: string
          total_monthly_cost?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      bot_config: {
        Row: {
          bot_name: string
          company_name: string
          created_at: string
          fallback_message: string
          id: string
          updated_at: string
          user_id: string
          welcome_message: string
        }
        ComputedFields: never
        Insert: {
          bot_name?: string
          company_name?: string
          created_at?: string
          fallback_message?: string
          id?: string
          updated_at?: string
          user_id: string
          welcome_message?: string
        }
        Update: {
          bot_name?: string
          company_name?: string
          created_at?: string
          fallback_message?: string
          id?: string
          updated_at?: string
          user_id?: string
          welcome_message?: string
        }
        Relationships: []
      }
      cartoes_credito: {
        Row: {
          ativo: boolean
          banco: string | null
          bandeira: string | null
          conta_id: string | null
          cor: string
          created_at: string
          dia_fechamento: number
          dia_vencimento: number
          id: string
          meta_mensal: number | null
          nome: string
          ordem: number
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          banco?: string | null
          bandeira?: string | null
          conta_id?: string | null
          cor?: string
          created_at?: string
          dia_fechamento: number
          dia_vencimento: number
          id?: string
          meta_mensal?: number | null
          nome: string
          ordem?: number
          updated_at?: string
          usuario_id: string
        }
        Update: {
          ativo?: boolean
          banco?: string | null
          bandeira?: string | null
          conta_id?: string | null
          cor?: string
          created_at?: string
          dia_fechamento?: number
          dia_vencimento?: number
          id?: string
          meta_mensal?: number | null
          nome?: string
          ordem?: number
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cartoes_credito_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
        ]
      }
      categoria_grupos: {
        Row: {
          created_at: string
          icone: string
          id: string
          nome: string
          ordem: number
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icone?: string
          id?: string
          nome: string
          ordem?: number
          updated_at?: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          icone?: string
          id?: string
          nome?: string
          ordem?: number
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      categorias: {
        Row: {
          ativa: boolean
          created_at: string
          grupo_id: string | null
          id: string
          is_default: boolean
          nome: string
          orcamento: number
          ordem: number
          tipo: string
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          created_at?: string
          grupo_id?: string | null
          id?: string
          is_default?: boolean
          nome: string
          orcamento?: number
          ordem?: number
          tipo: string
          updated_at?: string
          usuario_id: string
        }
        Update: {
          ativa?: boolean
          created_at?: string
          grupo_id?: string | null
          id?: string
          is_default?: boolean
          nome?: string
          orcamento?: number
          ordem?: number
          tipo?: string
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categorias_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "categoria_grupos"
            referencedColumns: ["id"]
          },
        ]
      }
      category_budgets: {
        Row: {
          categoria_nome: string
          categoria_tipo: string
          ciclo_id: string | null
          created_at: string
          id: string
          orcamento: number
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          categoria_nome: string
          categoria_tipo: string
          ciclo_id?: string | null
          created_at?: string
          id?: string
          orcamento?: number
          updated_at?: string
          usuario_id: string
        }
        Update: {
          categoria_nome?: string
          categoria_tipo?: string
          ciclo_id?: string | null
          created_at?: string
          id?: string
          orcamento?: number
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      contas_bancarias: {
        Row: {
          ativo: boolean
          banco: string | null
          cor: string | null
          created_at: string
          id: string
          incluir_no_saldo: boolean
          nome: string
          observacoes: string | null
          saldo_atual: number | null
          saldo_atual_ajustado_em: string | null
          saldo_inicial: number
          tipo: string
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          banco?: string | null
          cor?: string | null
          created_at?: string
          id?: string
          incluir_no_saldo?: boolean
          nome: string
          observacoes?: string | null
          saldo_atual?: number | null
          saldo_atual_ajustado_em?: string | null
          saldo_inicial?: number
          tipo?: string
          updated_at?: string
          usuario_id: string
        }
        Update: {
          ativo?: boolean
          banco?: string | null
          cor?: string | null
          created_at?: string
          id?: string
          incluir_no_saldo?: boolean
          nome?: string
          observacoes?: string | null
          saldo_atual?: number | null
          saldo_atual_ajustado_em?: string | null
          saldo_inicial?: number
          tipo?: string
          updated_at?: string
          usuario_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          contact_name: string | null
          created_at: string
          id: string
          last_message: string | null
          last_message_time: string
          phone_number: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_name?: string | null
          created_at?: string
          id?: string
          last_message?: string | null
          last_message_time?: string
          phone_number: string
          user_id: string
        }
        Update: {
          contact_name?: string | null
          created_at?: string
          id?: string
          last_message?: string | null
          last_message_time?: string
          phone_number?: string
          user_id?: string
        }
        Relationships: []
      }
      keywords: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          keyword: string
          response: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          keyword: string
          response: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          keyword?: string
          response?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lancamentos: {
        Row: {
          cartao_id: string | null
          categoria: string
          conta_id: string | null
          created_at: string
          data: string
          descricao: string | null
          ganhos: number | null
          id: number
          parcelas: number
          quem_gastou: string
          recorrente_id: string | null
          tipo: string
          usuario_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          cartao_id?: string | null
          categoria: string
          conta_id?: string | null
          created_at?: string
          data: string
          descricao?: string | null
          ganhos?: number | null
          id?: number
          parcelas?: number
          quem_gastou: string
          recorrente_id?: string | null
          tipo: string
          usuario_id: string
          valor: number
        }
        Update: {
          cartao_id?: string | null
          categoria?: string
          conta_id?: string | null
          created_at?: string
          data?: string
          descricao?: string | null
          ganhos?: number | null
          id?: number
          parcelas?: number
          quem_gastou?: string
          recorrente_id?: string | null
          tipo?: string
          usuario_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "lancamentos_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_recorrente_id_fkey"
            columns: ["recorrente_id"]
            isOneToOne: false
            referencedRelation: "lancamentos_recorrentes"
            referencedColumns: ["id"]
          },
        ]
      }
      lancamentos_recorrentes: {
        Row: {
          ativo: boolean
          cartao_id: string | null
          categoria: string
          conta_id: string | null
          created_at: string
          data_fim: string | null
          data_inicio: string
          descricao: string
          dia_mes: number | null
          dia_semana: number | null
          frequencia: string
          id: string
          mes_ano: number | null
          observacao: string | null
          parcelas: number
          proxima_execucao: string
          quem_gastou: string | null
          tipo: string
          ultima_execucao: string | null
          updated_at: string
          usuario_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          cartao_id?: string | null
          categoria: string
          conta_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          descricao: string
          dia_mes?: number | null
          dia_semana?: number | null
          frequencia?: string
          id?: string
          mes_ano?: number | null
          observacao?: string | null
          parcelas?: number
          proxima_execucao?: string
          quem_gastou?: string | null
          tipo?: string
          ultima_execucao?: string | null
          updated_at?: string
          usuario_id: string
          valor: number
        }
        Update: {
          ativo?: boolean
          cartao_id?: string | null
          categoria?: string
          conta_id?: string | null
          created_at?: string
          data_fim?: string | null
          data_inicio?: string
          descricao?: string
          dia_mes?: number | null
          dia_semana?: number | null
          frequencia?: string
          id?: string
          mes_ano?: number | null
          observacao?: string | null
          parcelas?: number
          proxima_execucao?: string
          quem_gastou?: string | null
          tipo?: string
          ultima_execucao?: string | null
          updated_at?: string
          usuario_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "lancamentos_recorrentes_cartao_id_fkey"
            columns: ["cartao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lancamentos_recorrentes_conta_id_fkey"
            columns: ["conta_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          is_from_bot: boolean
          message_text: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          is_from_bot?: boolean
          message_text: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          is_from_bot?: boolean
          message_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      metas_aportes: {
        Row: {
          created_at: string
          data: string
          id: string
          meta_id: string
          observacao: string | null
          usuario_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: string
          id?: string
          meta_id: string
          observacao?: string | null
          usuario_id: string
          valor: number
        }
        Update: {
          created_at?: string
          data?: string
          id?: string
          meta_id?: string
          observacao?: string | null
          usuario_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "metas_aportes_meta_id_fkey"
            columns: ["meta_id"]
            isOneToOne: false
            referencedRelation: "metas_financeiras"
            referencedColumns: ["id"]
          },
        ]
      }
      metas_financeiras: {
        Row: {
          concluida: boolean
          cor: string
          created_at: string
          icone: string
          id: string
          nome: string
          ordem: number
          prazo: string | null
          tipo: string
          updated_at: string
          usuario_id: string
          valor_alvo: number
          valor_inicial: number
        }
        ComputedFields: never
        Insert: {
          concluida?: boolean
          cor?: string
          created_at?: string
          icone?: string
          id?: string
          nome: string
          ordem?: number
          prazo?: string | null
          tipo?: string
          updated_at?: string
          usuario_id: string
          valor_alvo: number
          valor_inicial?: number
        }
        Update: {
          concluida?: boolean
          cor?: string
          created_at?: string
          icone?: string
          id?: string
          nome?: string
          ordem?: number
          prazo?: string | null
          tipo?: string
          updated_at?: string
          usuario_id?: string
          valor_alvo?: number
          valor_inicial?: number
        }
        Relationships: []
      }
      properties: {
        Row: {
          address: string
          area: number
          bathrooms: number
          bedrooms: number
          condo: number
          created_at: string
          final_score: number
          fire_insurance: number
          floor: string | null
          id: string
          images: string[] | null
          iptu: number
          is_favorite: boolean
          is_furnished: string
          location_summary: string | null
          notes: string | null
          other_fees: number
          parking_spaces: number
          rent: number
          scores: NonNullable<Json>
          source_url: string | null
          title: string
          total_monthly_cost: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          area: number
          bathrooms?: number
          bedrooms?: number
          condo?: number
          created_at?: string
          final_score?: number
          fire_insurance?: number
          floor?: string | null
          id?: string
          images?: string[] | null
          iptu?: number
          is_favorite?: boolean
          is_furnished?: string
          location_summary?: string | null
          notes?: string | null
          other_fees?: number
          parking_spaces?: number
          rent: number
          scores?: NonNullable<Json>
          source_url?: string | null
          title: string
          total_monthly_cost: number
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          area?: number
          bathrooms?: number
          bedrooms?: number
          condo?: number
          created_at?: string
          final_score?: number
          fire_insurance?: number
          floor?: string | null
          id?: string
          images?: string[] | null
          iptu?: number
          is_favorite?: boolean
          is_furnished?: string
          location_summary?: string | null
          notes?: string | null
          other_fees?: number
          parking_spaces?: number
          rent?: number
          scores?: NonNullable<Json>
          source_url?: string | null
          title?: string
          total_monthly_cost?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      simulacoes_orcamento: {
        Row: {
          ano: number
          categoria_nome: string
          categoria_tipo: string
          created_at: string
          id: string
          mes: number
          updated_at: string
          usuario_id: string
          valor_previsto: number
        }
        ComputedFields: never
        Insert: {
          ano?: number
          categoria_nome: string
          categoria_tipo: string
          created_at?: string
          id?: string
          mes: number
          updated_at?: string
          usuario_id: string
          valor_previsto?: number
        }
        Update: {
          ano?: number
          categoria_nome?: string
          categoria_tipo?: string
          created_at?: string
          id?: string
          mes?: number
          updated_at?: string
          usuario_id?: string
          valor_previsto?: number
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          stripe_customer_id: string | null
          subscribed: boolean
          subscription_end: string | null
          subscription_tier: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_addresses: {
        Row: {
          address: string
          cep: string | null
          created_at: string
          custom_label: string | null
          id: string
          label: string
          latitude: number | null
          longitude: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          cep?: string | null
          created_at?: string
          custom_label?: string | null
          id?: string
          label: string
          latitude?: number | null
          longitude?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          cep?: string | null
          created_at?: string
          custom_label?: string | null
          id?: string
          label?: string
          latitude?: number | null
          longitude?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_criteria_preferences: {
        Row: {
          ativo: boolean
          created_at: string
          criterio_nome: string
          id: string
          peso: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          criterio_nome: string
          id?: string
          peso?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          criterio_nome?: string
          id?: string
          peso?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          cartao_padrao_id: string | null
          conta_padrao_id: string | null
          created_at: string
          cycle_start_day: number
          id: string
          meta_cartao_credito_total: number | null
          onboarding_completed: boolean
          responsaveis: string[]
          responsavel_padrao: string | null
          ultimo_cartao_id: string | null
          updated_at: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          cartao_padrao_id?: string | null
          conta_padrao_id?: string | null
          created_at?: string
          cycle_start_day?: number
          id?: string
          meta_cartao_credito_total?: number | null
          onboarding_completed?: boolean
          responsaveis?: string[]
          responsavel_padrao?: string | null
          ultimo_cartao_id?: string | null
          updated_at?: string
          usuario_id: string
        }
        Update: {
          cartao_padrao_id?: string | null
          conta_padrao_id?: string | null
          created_at?: string
          cycle_start_day?: number
          id?: string
          meta_cartao_credito_total?: number | null
          onboarding_completed?: boolean
          responsaveis?: string[]
          responsavel_padrao?: string | null
          ultimo_cartao_id?: string | null
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_preferences_cartao_padrao_id_fkey"
            columns: ["cartao_padrao_id"]
            isOneToOne: false
            referencedRelation: "cartoes_credito"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_preferences_conta_padrao_id_fkey"
            columns: ["conta_padrao_id"]
            isOneToOne: false
            referencedRelation: "contas_bancarias"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profiles: {
        Row: {
          created_at: string
          faixa_preco: string | null
          furnished_bonus: boolean
          id: string
          intencao: string | null
          objetivo_principal: string
          objetivo_principal_multi: string[] | null
          phone: string | null
          profile_type: string
          regiao_referencia: string | null
          situacao_moradia: string
          situacao_moradia_multi: string[] | null
          updated_at: string
          user_id: string
          valor_principal: string
          valor_principal_multi: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          faixa_preco?: string | null
          furnished_bonus?: boolean
          id?: string
          intencao?: string | null
          objetivo_principal: string
          objetivo_principal_multi?: string[] | null
          phone?: string | null
          profile_type: string
          regiao_referencia?: string | null
          situacao_moradia: string
          situacao_moradia_multi?: string[] | null
          updated_at?: string
          user_id: string
          valor_principal: string
          valor_principal_multi?: string[] | null
        }
        Update: {
          created_at?: string
          faixa_preco?: string | null
          furnished_bonus?: boolean
          id?: string
          intencao?: string | null
          objetivo_principal?: string
          objetivo_principal_multi?: string[] | null
          phone?: string | null
          profile_type?: string
          regiao_referencia?: string | null
          situacao_moradia?: string
          situacao_moradia_multi?: string[] | null
          updated_at?: string
          user_id?: string
          valor_principal?: string
          valor_principal_multi?: string[] | null
        }
        Relationships: []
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
          role: Database["public"]["Enums"]["app_role"]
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
      waha_config: {
        Row: {
          api_token: string
          api_url: string
          created_at: string
          id: string
          instance_id: string
          phone_number: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_token: string
          api_url: string
          created_at?: string
          id?: string
          instance_id: string
          phone_number?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_token?: string
          api_url?: string
          created_at?: string
          id?: string
          instance_id?: string
          phone_number?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_finance_users: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          is_verified: boolean
          phone_number: string
          report_frequency: string
          report_hour: number
          report_type: string
          selected_categories: string[]
          updated_at: string
          usuario_id: string
          weekly_month_categorias: string[]
          weekly_report_day: number
          weekly_report_days: number[]
          weekly_report_enabled: boolean
          weekly_report_hour: number
          weekly_scope_categorias: string[]
          weekly_scope_nome: string | null
          weekly_scope_tipo: string
          weekly_week_start: number
          whatsapp_cycle_day: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          is_verified?: boolean
          phone_number: string
          report_frequency?: string
          report_hour?: number
          report_type?: string
          selected_categories?: string[]
          updated_at?: string
          usuario_id: string
          weekly_month_categorias?: string[]
          weekly_report_day?: number
          weekly_report_days?: number[]
          weekly_report_enabled?: boolean
          weekly_report_hour?: number
          weekly_scope_categorias?: string[]
          weekly_scope_nome?: string | null
          weekly_scope_tipo?: string
          weekly_week_start?: number
          whatsapp_cycle_day?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          is_verified?: boolean
          phone_number?: string
          report_frequency?: string
          report_hour?: number
          report_type?: string
          selected_categories?: string[]
          updated_at?: string
          usuario_id?: string
          weekly_month_categorias?: string[]
          weekly_report_day?: number
          weekly_report_days?: number[]
          weekly_report_enabled?: boolean
          weekly_report_hour?: number
          weekly_scope_categorias?: string[]
          weekly_scope_nome?: string | null
          weekly_scope_tipo?: string
          weekly_week_start?: number
          whatsapp_cycle_day?: number | null
        }
        Relationships: []
      }
      whatsapp_verification_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          phone_number: string
          usuario_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          id?: string
          phone_number: string
          usuario_id: string
          verified_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          phone_number?: string
          usuario_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      seed_default_categorias: {
        Args: { _user_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
