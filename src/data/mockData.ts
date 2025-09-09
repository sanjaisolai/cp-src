import { ProcessedSession, DocumentComparison } from '../types';

export const mockSessions: ProcessedSession[] = [
  {
    session_id: 'sess_001',
    user_id: 'user_123',
    status: 'completed',
    inserted_on: '2024-01-14T14:22:00.000Z',
    escalation_status: 'yes',
    documents: {
      contract: {
        document_type: 'Contract',
        extracted_at: '2024-01-14 14:22:10',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-002', confidence: 0.93, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-67890', confidence: 0.97, is_missing: false },
          { field_name: 'Contract Value', value: '$85,500.00', confidence: 0.94, is_missing: false },
          { field_name: 'Start Date', value: '2024-01-14', confidence: 0.96, is_missing: false },
          { field_name: 'End Date', value: '2024-11-30', confidence: 0.89, is_missing: false },
        ]
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        extracted_at: '2024-01-14 14:22:18',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-002', confidence: 0.95, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-67890', confidence: 0.92, is_missing: false },
          { field_name: 'Purchase Amount', value: '$18,500.00', confidence: 0.91, is_missing: false },
          { field_name: 'Order Date', value: '2024-01-14', confidence: 0.97, is_missing: false },
          { field_name: 'Delivery Date', value: '2024-02-28', confidence: 0.89, is_missing: false },
        ]
      },
      agreement: {
        document_type: 'Agreement',
        extracted_at: '2024-01-14 14:22:25',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-002', confidence: 0.94, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-67890', confidence: 0.96, is_missing: false },
          { field_name: 'Agreement Terms', value: 'Extended Terms & Conditions', confidence: 0.88, is_missing: false },
          { field_name: 'Payment Terms', value: 'Net 45', confidence: 0.92, is_missing: false },
          { field_name: 'Warranty Period', value: '18 months', confidence: 0.87, is_missing: false },
        ]
      },
      deals: {
        document_type: 'Deals',
        extracted_at: '2024-01-14 14:22:32',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-67890', confidence: 0.95, is_missing: false },
          { field_name: 'Deal Amount', value: '$12,000.00', confidence: 0.93, is_missing: false },
          { field_name: 'Deal Type', value: 'Early Payment Discount', confidence: 0.91, is_missing: false },
          { field_name: 'Valid Until', value: '2024-05-31', confidence: 0.89, is_missing: false },
          { field_name: 'Discount Rate', value: '5%', confidence: 0.94, is_missing: false },
        ]
      }
    }
  },
  {
    session_id: 'sess_002',
    user_id: 'user_123',
    status: 'completed',
    inserted_on: '2024-01-13T09:15:00.000Z',
    escalation_status: 'no',
    documents: {
      contract: {
        document_type: 'Contract',
        extracted_at: '2024-01-13 09:15:10',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-003', confidence: 0.98, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-54321', confidence: 0.97, is_missing: false },
          { field_name: 'Contract Value', value: '$200,000.00', confidence: 0.96, is_missing: false },
          { field_name: 'Start Date', value: '2024-01-13', confidence: 0.99, is_missing: false },
          { field_name: 'End Date', value: '2024-12-31', confidence: 0.95, is_missing: false },
        ]
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        extracted_at: '2024-01-13 09:15:18',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-003', confidence: 0.97, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-54321', confidence: 0.95, is_missing: false },
          { field_name: 'Purchase Amount', value: '$35,000.00', confidence: 0.94, is_missing: false },
          { field_name: 'Order Date', value: '2024-01-13', confidence: 0.98, is_missing: false },
          { field_name: 'Delivery Date', value: '2024-02-15', confidence: 0.92, is_missing: false },
        ]
      },
      agreement: {
        document_type: 'Agreement',
        extracted_at: '2024-01-13 09:15:25',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-003', confidence: 0.96, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-54321', confidence: 0.94, is_missing: false },
          { field_name: 'Agreement Terms', value: 'Premium Terms & Conditions', confidence: 0.93, is_missing: false },
          { field_name: 'Payment Terms', value: 'Net 15', confidence: 0.91, is_missing: false },
          { field_name: 'Warranty Period', value: '24 months', confidence: 0.89, is_missing: false },
        ]
      },
      deals: {
        document_type: 'Deals',
        extracted_at: '2024-01-13 09:15:32',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-54321', confidence: 0.95, is_missing: false },
          { field_name: 'Deal Amount', value: '$25,000.00', confidence: 0.93, is_missing: false },
          { field_name: 'Deal Type', value: 'Bulk Purchase Discount', confidence: 0.92, is_missing: false },
          { field_name: 'Valid Until', value: '2024-08-31', confidence: 0.90, is_missing: false },
          { field_name: 'Discount Rate', value: '15%', confidence: 0.88, is_missing: false },
        ]
      }
    }
  },
  {
    session_id: 'sess_003',
    user_id: 'user_123',
    status: 'completed',
    inserted_on: '2024-01-12T16:45:00.000Z',
    escalation_status: 'no',
    documents: {
      contract: {
        document_type: 'Contract',
        extracted_at: '2024-01-12 16:45:10',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-004', confidence: 0.97, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-98765', confidence: 0.96, is_missing: false },
          { field_name: 'Contract Value', value: '$75,000.00', confidence: 0.95, is_missing: false },
          { field_name: 'Start Date', value: '2024-01-12', confidence: 0.98, is_missing: false },
          { field_name: 'End Date', value: '2024-10-31', confidence: 0.94, is_missing: false },
        ]
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        extracted_at: '2024-01-12 16:45:18',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-004', confidence: 0.96, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-98765', confidence: 0.95, is_missing: false },
          { field_name: 'Purchase Amount', value: '$12,500.00', confidence: 0.94, is_missing: false },
          { field_name: 'Order Date', value: '2024-01-12', confidence: 0.97, is_missing: false },
          { field_name: 'Delivery Date', value: '2024-02-10', confidence: 0.93, is_missing: false },
        ]
      },
      agreement: {
        document_type: 'Agreement',
        extracted_at: '2024-01-12 16:45:25',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-004', confidence: 0.95, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-98765', confidence: 0.94, is_missing: false },
          { field_name: 'Agreement Terms', value: 'Basic Terms & Conditions', confidence: 0.92, is_missing: false },
          { field_name: 'Payment Terms', value: 'Net 30', confidence: 0.91, is_missing: false },
          { field_name: 'Warranty Period', value: '6 months', confidence: 0.90, is_missing: false },
        ]
      },
      deals: {
        document_type: 'Deals',
        extracted_at: '2024-01-12 16:45:32',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-98765', confidence: 0.94, is_missing: false },
          { field_name: 'Deal Amount', value: '$8,500.00', confidence: 0.93, is_missing: false },
          { field_name: 'Deal Type', value: 'New Customer Discount', confidence: 0.92, is_missing: false },
          { field_name: 'Valid Until', value: '2024-04-30', confidence: 0.91, is_missing: false },
          { field_name: 'Discount Rate', value: '8%', confidence: 0.90, is_missing: false },
        ]
      }
    }
  },
  {
    session_id: 'sess_004',
    user_id: 'user_123',
    status: 'completed',
    inserted_on: '2024-01-11T11:30:00.000Z',
    escalation_status: 'yes',
    documents: {
      contract: {
        document_type: 'Contract',
        extracted_at: '2024-01-11 11:30:10',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-005', confidence: 0.89, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-11111', confidence: 0.88, is_missing: false },
          { field_name: 'Contract Value', value: '$150,000.00', confidence: 0.87, is_missing: false },
          { field_name: 'Start Date', value: '2024-01-11', confidence: 0.86, is_missing: false },
          { field_name: 'End Date', value: '2024-12-31', confidence: 0.85, is_missing: false },
        ]
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        extracted_at: '2024-01-11 11:30:18',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-005', confidence: 0.84, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-11111', confidence: 0.83, is_missing: false },
          { field_name: 'Purchase Amount', value: '$30,000.00', confidence: 0.82, is_missing: false },
          { field_name: 'Order Date', value: '2024-01-11', confidence: 0.81, is_missing: false },
          { field_name: 'Delivery Date', value: '2024-02-20', confidence: 0.80, is_missing: false },
        ]
      },
      agreement: {
        document_type: 'Agreement',
        extracted_at: '2024-01-11 11:30:25',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-005', confidence: 0.79, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-11111', confidence: 0.78, is_missing: false },
          { field_name: 'Agreement Terms', value: 'Complex Terms & Conditions', confidence: 0.77, is_missing: false },
          { field_name: 'Payment Terms', value: 'Net 60', confidence: 0.76, is_missing: false },
          { field_name: 'Warranty Period', value: '36 months', confidence: 0.75, is_missing: false },
        ]
      },
      deals: {
        document_type: 'Deals',
        extracted_at: '2024-01-11 11:30:32',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-11111', confidence: 0.74, is_missing: false },
          { field_name: 'Deal Amount', value: '$20,000.00', confidence: 0.73, is_missing: false },
          { field_name: 'Deal Type', value: 'Long-term Partnership', confidence: 0.72, is_missing: false },
          { field_name: 'Valid Until', value: '2024-12-31', confidence: 0.71, is_missing: false },
          { field_name: 'Discount Rate', value: '20%', confidence: 0.70, is_missing: false },
        ]
      }
    }
  },
  {
    session_id: 'sess_005',
    user_id: 'user_123',
    status: 'completed',
    inserted_on: '2024-01-10T08:15:00.000Z',
    escalation_status: 'no',
    documents: {
      contract: {
        document_type: 'Contract',
        extracted_at: '2024-01-10 08:15:10',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-006', confidence: 0.99, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-22222', confidence: 0.98, is_missing: false },
          { field_name: 'Contract Value', value: '$95,000.00', confidence: 0.97, is_missing: false },
          { field_name: 'Start Date', value: '2024-01-10', confidence: 0.96, is_missing: false },
          { field_name: 'End Date', value: '2024-09-30', confidence: 0.95, is_missing: false },
        ]
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        extracted_at: '2024-01-10 08:15:18',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-006', confidence: 0.94, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-22222', confidence: 0.93, is_missing: false },
          { field_name: 'Purchase Amount', value: '$19,000.00', confidence: 0.92, is_missing: false },
          { field_name: 'Order Date', value: '2024-01-10', confidence: 0.91, is_missing: false },
          { field_name: 'Delivery Date', value: '2024-02-05', confidence: 0.90, is_missing: false },
        ]
      },
      agreement: {
        document_type: 'Agreement',
        extracted_at: '2024-01-10 08:15:25',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-006', confidence: 0.89, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-22222', confidence: 0.88, is_missing: false },
          { field_name: 'Agreement Terms', value: 'Standard Terms & Conditions', confidence: 0.87, is_missing: false },
          { field_name: 'Payment Terms', value: 'Net 30', confidence: 0.86, is_missing: false },
          { field_name: 'Warranty Period', value: '12 months', confidence: 0.85, is_missing: false },
        ]
      },
      deals: {
        document_type: 'Deals',
        extracted_at: '2024-01-10 08:15:32',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-22222', confidence: 0.84, is_missing: false },
          { field_name: 'Deal Amount', value: '$9,500.00', confidence: 0.83, is_missing: false },
          { field_name: 'Deal Type', value: 'Seasonal Discount', confidence: 0.82, is_missing: false },
          { field_name: 'Valid Until', value: '2024-03-31', confidence: 0.81, is_missing: false },
          { field_name: 'Discount Rate', value: '12%', confidence: 0.80, is_missing: false },
        ]
      }
    }
  },
  {
    session_id: 'sess_006',
    user_id: 'user_123',
    status: 'completed',
    inserted_on: '2024-01-09T14:20:00.000Z',
    escalation_status: 'yes',
    documents: {
      contract: {
        document_type: 'Contract',
        extracted_at: '2024-01-09 14:20:10',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-007', confidence: 0.78, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-33333', confidence: 0.77, is_missing: false },
          { field_name: 'Contract Value', value: '$180,000.00', confidence: 0.76, is_missing: false },
          { field_name: 'Start Date', value: '2024-01-09', confidence: 0.75, is_missing: false },
          { field_name: 'End Date', value: '2024-12-31', confidence: 0.74, is_missing: false },
        ]
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        extracted_at: '2024-01-09 14:20:18',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-007', confidence: 0.73, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-33333', confidence: 0.72, is_missing: false },
          { field_name: 'Purchase Amount', value: '$36,000.00', confidence: 0.71, is_missing: false },
          { field_name: 'Order Date', value: '2024-01-09', confidence: 0.70, is_missing: false },
          { field_name: 'Delivery Date', value: '2024-02-25', confidence: 0.69, is_missing: false },
        ]
      },
      agreement: {
        document_type: 'Agreement',
        extracted_at: '2024-01-09 14:20:25',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-007', confidence: 0.68, is_missing: false },
          { field_name: 'Vendor/Supplier ID', value: 'VND-33333', confidence: 0.67, is_missing: false },
          { field_name: 'Agreement Terms', value: 'Advanced Terms & Conditions', confidence: 0.66, is_missing: false },
          { field_name: 'Payment Terms', value: 'Net 45', confidence: 0.65, is_missing: false },
          { field_name: 'Warranty Period', value: '18 months', confidence: 0.64, is_missing: false },
        ]
      },
      deals: {
        document_type: 'Deals',
        extracted_at: '2024-01-09 14:20:32',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-33333', confidence: 0.63, is_missing: false },
          { field_name: 'Deal Amount', value: '$18,000.00', confidence: 0.62, is_missing: false },
          { field_name: 'Deal Type', value: 'Premium Customer Discount', confidence: 0.61, is_missing: false },
          { field_name: 'Valid Until', value: '2024-07-31', confidence: 0.60, is_missing: false },
          { field_name: 'Discount Rate', value: '18%', confidence: 0.59, is_missing: false },
        ]
      }
    }
  }
];

export const mockComparisons: { [key: string]: DocumentComparison[] } = {
  'sess_001': [
    {
      field_name: 'Contract Number',
      contract: 'CNT-2024-002',
      purchasing_order: 'CNT-2024-002',
      agreement: 'CNT-2024-002',
      deals: null,
      matches: true
    },
    {
      field_name: 'Vendor/Supplier ID',
      contract: 'VND-67890',
      purchasing_order: 'VND-67890',
      agreement: 'VND-67890',
      deals: 'VND-67890',
      matches: true
    }
  ],
  'sess_002': [
    {
      field_name: 'Contract Number',
      contract: 'CNT-2024-003',
      purchasing_order: 'CNT-2024-003',
      agreement: 'CNT-2024-003',
      deals: null,
      matches: true
    },
    {
      field_name: 'Vendor/Supplier ID',
      contract: 'VND-54321',
      purchasing_order: 'VND-54321',
      agreement: 'VND-54321',
      deals: 'VND-54321',
      matches: true
    }
  ],
  'sess_003': [
    {
      field_name: 'Contract Number',
      contract: 'CNT-2024-004',
      purchasing_order: 'CNT-2024-004',
      agreement: 'CNT-2024-004',
      deals: null,
      matches: true
    },
    {
      field_name: 'Vendor/Supplier ID',
      contract: 'VND-98765',
      purchasing_order: 'VND-98765',
      agreement: 'VND-98765',
      deals: 'VND-98765',
      matches: true
    }
  ],
  'sess_004': [
    {
      field_name: 'Contract Number',
      contract: 'CNT-2024-005',
      purchasing_order: 'CNT-2024-005',
      agreement: 'CNT-2024-005',
      deals: null,
      matches: true
    },
    {
      field_name: 'Vendor/Supplier ID',
      contract: 'VND-11111',
      purchasing_order: 'VND-11111',
      agreement: 'VND-11111',
      deals: 'VND-11111',
      matches: true
    }
  ],
  'sess_005': [
    {
      field_name: 'Contract Number',
      contract: 'CNT-2024-006',
      purchasing_order: 'CNT-2024-006',
      agreement: 'CNT-2024-006',
      deals: null,
      matches: true
    },
    {
      field_name: 'Vendor/Supplier ID',
      contract: 'VND-22222',
      purchasing_order: 'VND-22222',
      agreement: 'VND-22222',
      deals: 'VND-22222',
      matches: true
    }
  ],
  'sess_006': [
    {
      field_name: 'Contract Number',
      contract: 'CNT-2024-007',
      purchasing_order: 'CNT-2024-007',
      agreement: 'CNT-2024-007',
      deals: null,
      matches: true
    },
    {
      field_name: 'Vendor/Supplier ID',
      contract: 'VND-33333',
      purchasing_order: 'VND-33333',
      agreement: 'VND-33333',
      deals: 'VND-33333',
      matches: true
    }
  ]
};

export const chartData = {
  monthlyProcessed: [
    { month: 'Jan', documents: 45 },
    { month: 'Feb', documents: 52 },
    { month: 'Mar', documents: 48 },
    { month: 'Apr', documents: 61 },
    { month: 'May', documents: 55 },
    { month: 'Jun', documents: 67 },
  ],
  documentTypes: [
    { name: 'Purchase Orders', value: 120, color: '#0c4a42' },
    { name: 'Sales Invoices', value: 98, color: '#2d5a52' },
    { name: 'Delivery Receipts', value: 85, color: '#4e6b62' },
  ],
  processingAccuracy: [
    { day: 'Mon', accuracy: 95 },
    { day: 'Tue', accuracy: 97 },
    { day: 'Wed', accuracy: 94 },
    { day: 'Thu', accuracy: 96 },
    { day: 'Fri', accuracy: 98 },
    { day: 'Sat', accuracy: 92 },
    { day: 'Sun', accuracy: 89 },
  ]
};