export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
  tokens?: {
    access_token: string;
    id_token: string;
    refresh_token: string;
  };
}

export interface ProcessedSession {
  session_id: string;
  user_id: string;
  status: 'completed' | 'processing' | 'failed';
  escalation_status?: 'yes' | 'no';
  inserted_on: string;
  documents?: {
    contract?: DocumentData;
    purchasing_order?: DocumentData;
    agreement?: DocumentData;
    deals?: DocumentData;
  };
}

export interface DocumentData {
  document_type: string;
  fields: DocumentField[];
  extracted_at: string;
}

export interface DocumentField {
  field_name: string;
  value: string | null;
  confidence: number;
  is_missing: boolean;
}

export interface DocumentComparison {
  field_name: string;
  contract: string | null;
  purchasing_order: string | null;
  agreement: string | null;
  deals: string | null;
  matches: boolean;
}