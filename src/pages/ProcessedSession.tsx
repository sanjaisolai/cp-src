import React, { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, MinusCircle, Download } from 'lucide-react';
import Card from '../components/UI/Card';
import { useParams } from 'react-router-dom';
// Removed API usage; using static data for session details

// Types
type DocumentField = {
  field_name: string;
  value: string | null;
};

type DocumentData = {
  document_type: string;
  fields: DocumentField[];
  s3_url?: string;
};

type Documents = {
  contract: DocumentData;
  purchasing_order: DocumentData;
  agreement: DocumentData;
  deals: DocumentData;
};

type FieldCheck = {
  label: string;
  docs: (keyof Documents)[];
  match: boolean;
};

type ApiResponse = {
  status: number;
  data: {
    purchase_order: {
      PO_amount: string;
      PO_number: string;
      supplier_number: string;
      material_quantity: string;
    };
    goods_receipt: {
      PO_number: string;
      gr_quantity: string;
      supplier_number: string;
    };
    supplier_invoice: {
      PO_number: string;
      gr_quantity: string;
      invoice_amount: string;
      invoice_number: string;
      supplier_number: string;
    };
    purchase_order_s3: string;
    goods_receipt_s3: string;
    supplier_invoice_s3: string;
    field_check: {
      po_number: [string, string, string, string];
      gr_quantity: [string, string, string, string];
      supplier_number: [string, string, string, string];
    };
  };
};

const FIELD_CHECKS: FieldCheck[] = [
  {
    label: 'Contract Number',
    docs: ['contract', 'purchasing_order', 'agreement'],
    match: true,
  },
  {
    label: 'Vendor/Supplier ID',
    docs: ['contract', 'purchasing_order', 'agreement', 'deals'],
    match: true,
  },
  {
    label: 'Contract Value',
    docs: ['contract'],
    match: false,
  },
  {
    label: 'Purchase Amount',
    docs: ['purchasing_order'],
    match: false,
  },
  {
    label: 'Agreement Terms',
    docs: ['agreement'],
    match: false,
  },
  {
    label: 'Deal Amount',
    docs: ['deals'],
    match: false,
  },
];

const getFieldValue = (doc: DocumentData, fieldName: string): string | null => {
  const field = doc.fields.find((f: DocumentField) => f.field_name === fieldName);
  return field ? field.value : null;
};

// Helper to normalize display values (treat 'none' and null as missing)
const getDisplayValue = (value: string | null | undefined): string | JSX.Element => {
  if (!value || 
      value.toLowerCase() === 'none' || 
      value.trim() === '' ||
      value === 'null' ||
      value === 'undefined') {
    return <span className="text-gray-400">Missing</span>;
  }
  return value;
};

const ProcessedSession: React.FC = () => {
  const [documents, setDocuments] = useState<Documents | null>(null);
  const [fieldChecks, setFieldChecks] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { sessionId } = useParams();
  console.log("sessionId", sessionId);

  useEffect(() => {
    fetchSessionData();
  }, [sessionId]);

  const fetchSessionData = () => {
    setLoading(true);
    
    // Generate static data based on sessionId
    const staticDocuments: Documents = {
      contract: {
        document_type: 'Contract',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-001' },
          { field_name: 'Vendor/Supplier ID', value: 'VND-12345' },
          { field_name: 'Contract Value', value: '$125,000.00' },
          { field_name: 'Start Date', value: '2024-01-15' },
          { field_name: 'End Date', value: '2024-12-31' },
          { field_name: 'Contract Type', value: 'Service Agreement' },
          { field_name: 'Renewal Terms', value: 'Annual' },
        
        ],
        s3_url: 'https://example.com/contract.pdf',
      },
      purchasing_order: {
        document_type: 'Purchasing Order',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-001' },
          { field_name: 'Vendor/Supplier ID', value: 'VND-12345' },
          { field_name: 'Purchase Amount', value: '$25,000.00' },
          { field_name: 'Order Date', value: '2024-02-15' },
          { field_name: 'Delivery Date', value: '2024-03-01' },
          { field_name: 'PO Number', value: 'PO-2024-001' },
          { field_name: 'Quantity', value: '100 units' },
         
        ],
        s3_url: 'https://example.com/purchase-order.pdf',
      },
      agreement: {
        document_type: 'Agreement',
        fields: [
          { field_name: 'Contract Number', value: 'CNT-2024-001' },
          { field_name: 'Vendor/Supplier ID', value: 'VND-12345' },
          { field_name: 'Agreement Terms', value: 'Standard Terms & Conditions' },
          { field_name: 'Payment Terms', value: 'Net 30' },
          { field_name: 'Warranty Period', value: '12 months' },
          { field_name: 'Service Level', value: '99.9% uptime' },
          { field_name: 'Support Hours', value: '24/7' },
          
        ],
        s3_url: 'https://example.com/agreement.pdf',
      },
      deals: {
        document_type: 'Deals',
        fields: [
          { field_name: 'Vendor/Supplier ID', value: 'VND-12345' },
          { field_name: 'Deal Amount', value: '$15,000.00' },
          { field_name: 'Deal Type', value: 'Volume Discount' },
          { field_name: 'Valid Until', value: '2024-06-30' },
          { field_name: 'Discount Rate', value: '10%' },
          { field_name: 'Minimum Order', value: '$50,000' },
          { field_name: 'Deal Status', value: 'Active' },
         
        ],
        s3_url: 'https://example.com/deals.pdf',
      },
    };
    
    // Static field check data
    const staticFieldChecks = {
      contract_number: ['CNT-2024-001', 'CNT-2024-001', 'CNT-2024-001', 'yes'],
      vendor_supplier_id: ['VND-12345', 'VND-12345', 'VND-12345', 'VND-12345', 'yes'],
    };
    
    setDocuments(staticDocuments);
    setFieldChecks(staticFieldChecks);
    setLoading(false);
  };

  const handleDownload = (url: string, documentType: string) => {
    // Open PDF in new window/tab instead of downloading
    window.open(url, '_blank');
  };

  // Document objects
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600">Loading session data...</div>
      </div>
    );
  }

  if (!documents) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600">No session data available</div>
      </div>
    );
  }

  // Get status icon based on field check result
  const getFieldCheckStatusIcon = (status: string) => {
    if (status === 'yes') return <CheckCircle className="w-5 h-5 text-green-500" aria-label="Match" />;
    return <AlertCircle className="w-5 h-5 text-red-500" aria-label="Mismatch" />;
  };

  // Field check data mapping
  const fieldCheckData = [
    {
      field: 'Contract Number',
      contract: getDisplayValue(fieldChecks?.contract_number?.[0]),
      purchasingOrder: getDisplayValue(fieldChecks?.contract_number?.[1]),
      agreement: getDisplayValue(fieldChecks?.contract_number?.[2]),
      deals: <span className="text-gray-400">N/A</span>,
      status: fieldChecks?.contract_number?.[3] || 'yes',
    },
    {
      field: 'Vendor/Supplier ID',
      contract: getDisplayValue(fieldChecks?.vendor_supplier_id?.[0]),
      purchasingOrder: getDisplayValue(fieldChecks?.vendor_supplier_id?.[1]),
      agreement: getDisplayValue(fieldChecks?.vendor_supplier_id?.[2]),
      deals: getDisplayValue(fieldChecks?.vendor_supplier_id?.[3]),
      status: fieldChecks?.vendor_supplier_id?.[4] || 'yes',
    },
  ];

  const renderDocumentCard = (docKey: string, doc: DocumentData) => (
    <Card className="p-6 flex flex-col h-full relative min-h-[400px]" key={docKey}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{doc.document_type}</h3>
        {doc.s3_url && (
          <button
            onClick={() => handleDownload(doc.s3_url!, doc.document_type)}
            className="p-2 text-green-700 hover:text-green-900 hover:bg-green-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-400"
            title={`Download ${doc.document_type}`}
            aria-label={`Open ${doc.document_type} PDF in new tab`}
            tabIndex={0}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleDownload(doc.s3_url!, doc.document_type); }}
          >
            <Download className="w-5 h-5" />
          </button>
        )}
      </div>
      <div className="space-y-3 flex-1">
        {doc.fields.map((field: DocumentField, idx: number) => {
          // More robust check for missing values
          const isMissing = !field.value || 
                           field.value.toLowerCase() === 'none' || 
                           field.value.trim() === '' ||
                           field.value === 'null' ||
                           field.value === 'undefined';
          return (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{field.field_name}</p>
                <p className="text-sm text-gray-600">{getDisplayValue(field.value)}</p>
              </div>
              <div className="ml-2">
                {isMissing ? (
                  <MinusCircle className="w-5 h-5 text-gray-400" aria-label="Missing" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-500" aria-label="Exists" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Session Info */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Session Details</h1>
        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
          Processed
        </span>
      </div>
      
      {/* Document Cards - Full Height Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(documents).map(([docKey, doc]) => renderDocumentCard(docKey, doc))}
      </div>
      {/* <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Field Consistency Check</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Field</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Contract</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Purchasing Order</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Agreement</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Deals</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {fieldCheckData.map((row, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{row.field}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{row.contract}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{row.purchasingOrder}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{row.agreement}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{row.deals}</td>
                  <td className="py-3 px-4">{getFieldCheckStatusIcon(row.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card> */}
    </div>
  );
};

export default ProcessedSession;