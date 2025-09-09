import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import FileUpload from '../components/UI/FileUpload';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import { Edit3, Check, X, AlertCircle, CheckCircle } from 'lucide-react';

// Set these in your .env file (VITE_ prefix for Vite, REACT_APP_ for CRA)
const REGION = import.meta.env.VITE_AWS_REGION || 'ap-southeast-1';
const BUCKET = 'cp-storage-s3';
const ACCESS_KEY_ID = import.meta.env.VITE_AWS_ACCESS_KEY_ID || '';
const SECRET_ACCESS_KEY = import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '';

const s3Client = new S3Client({
  region: REGION,
  credentials: {
    accessKeyId: ACCESS_KEY_ID,
    secretAccessKey: SECRET_ACCESS_KEY,
  },
});
console.log(s3Client, "s3Client");

const ProcessDocuments: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<{
    contract: File | null;
    purchasing_order: File | null;
    agreement: File | null;
    deals: File | null;
  }>({
    contract: null,
    purchasing_order: null,
    agreement: null,
    deals: null,
  });
  const [isLoading] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const navigate = useNavigate();

  // Document fields with some missing values
  const [documentFields, setDocumentFields] = useState({
    contract: [
      { name: 'Contract Number', value: '', required: true },
      { name: 'Vendor/Supplier ID', value: 'VND-12345', required: true },
      { name: 'Contract Value', value: '', required: true },
      { name: 'Start Date', value: '2024-01-15', required: true },
      { name: 'End Date', value: '2024-12-31', required: true },
      { name: 'Contract Type', value: '', required: true }
    ],
    purchasing_order: [
      { name: 'Contract Number', value: 'CNT-2024-001', required: true },
      { name: 'Vendor/Supplier ID', value: '', required: true },
      { name: 'Purchase Amount', value: '$25,000.00', required: true },
      { name: 'Order Date', value: '2024-02-15', required: true },
      { name: 'Delivery Date', value: '', required: true },
      { name: 'PO Number', value: 'PO-2024-001', required: true }
    ],
    agreement: [
      { name: 'Contract Number', value: 'CNT-2024-001', required: true },
      { name: 'Vendor/Supplier ID', value: 'VND-12345', required: true },
      { name: 'Agreement Terms', value: '', required: true },
      { name: 'Payment Terms', value: 'Net 30', required: true },
      { name: 'Warranty Period', value: '12 months', required: true },
      { name: 'Service Level', value: '', required: true }
    ],
    deals: [
      { name: 'Vendor/Supplier ID', value: 'VND-12345', required: true },
      { name: 'Deal Amount', value: '$15,000.00', required: true },
      { name: 'Deal Type', value: '', required: true },
      { name: 'Valid Until', value: '2024-06-30', required: true },
      { name: 'Discount Rate', value: '10%', required: true },
      { name: 'Deal Status', value: '', required: true }
    ]
  });

  const handleFileUpload = (type: 'contract' | 'purchasing_order' | 'agreement' | 'deals') =>
    (file: File | null) => {
      setUploadedFiles(prev => ({ ...prev, [type]: file }));
    };

  // Handle field editing functions
  const handleEditStart = (docType: string, fieldName: string, currentValue: string) => {
    setEditingField(`${docType}-${fieldName}`);
    setEditValue(currentValue);
  };

  const handleEditSave = (docType: string, fieldName: string) => {
    setDocumentFields(prev => ({
      ...prev,
      [docType]: prev[docType as keyof typeof prev].map(field => 
        field.name === fieldName 
          ? { ...field, value: editValue }
          : field
      )
    }));
    setEditingField(null);
    setEditValue('');
  };

  const handleEditCancel = () => {
    setEditingField(null);
    setEditValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent, docType: string, fieldName: string) => {
    if (e.key === 'Enter') {
      handleEditSave(docType, fieldName);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  const handleProcess = () => {
    // Start upload and API call in the background immediately
    uploadAndProcessFiles();
    // Navigate to /records after 2 seconds
    setTimeout(() => {
      navigate('/records');
    }, 2000);
  };

  // Move the upload and API logic here
  const uploadAndProcessFiles = async () => {
    try {
      const uploadTasks = [
        { file: uploadedFiles.contract, type: 'contract' },
        { file: uploadedFiles.purchasing_order, type: 'purchasing_order' },
        { file: uploadedFiles.agreement, type: 'agreement' },
        { file: uploadedFiles.deals, type: 'deals' },
      ];

      // Collect S3 URIs
      const s3Uris: string[] = [];
      // Generate a new session id
      const sessionId = uuidv4();
      console.log(sessionId, "sessionId");

      for (const { file, type } of uploadTasks) {
        if (!file) throw new Error(`Missing file for ${type} upload.`);
        const key = `input-original-file/${Date.now()}-${file.name}`;
        console.log('Processing file:', file.name, 'with key:', key);
        const arrayBuffer = await file.arrayBuffer();
        const command = new PutObjectCommand({
          Bucket: BUCKET,
          Key: key,
          Body: new Uint8Array(arrayBuffer),
          ContentType: file.type,
        });
        await s3Client.send(command);
        const original_s3Uri = `s3://${BUCKET}/${key}`;
        s3Uris.push(original_s3Uri);
        console.log('S3_URI_FOR_ORIGINAL_FILE:', original_s3Uri);
      }

      // Prepare and send the API request
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        flag: "document_process",
        data: {
          s3_uri: s3Uris,
          user_id: "test1",
          session_id: sessionId
        }
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: 'follow' as RequestRedirect
      };

      const response = await fetch(
        "https://tdy8srd469.execute-api.ap-southeast-1.amazonaws.com/dev/root",
        requestOptions
      );
      const result = await response.text();
      console.log('Background upload and API call complete.');
      console.log(result);
    } catch (err: any) {
      console.error('Background upload/API error:', err.message || err);
    }
  };

  const isProcessButtonDisabled = !(
    uploadedFiles.contract &&
    uploadedFiles.purchasing_order &&
    uploadedFiles.agreement &&
    uploadedFiles.deals
  ) || isLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Process Documents</h1>
      </div>

      <Card className="p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Upload Your Documents</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <FileUpload
            label="Contract"
            onFileSelect={handleFileUpload('contract')}
          />
          <FileUpload
            label="Purchasing Order"
            onFileSelect={handleFileUpload('purchasing_order')}
          />
          <FileUpload
            label="Agreement"
            onFileSelect={handleFileUpload('agreement')}
          />
          <FileUpload
            label="Deals"
            onFileSelect={handleFileUpload('deals')}
          />
        </div>
        <div className="flex flex-col items-center">
          <Button
            onClick={handleProcess}
            disabled={isProcessButtonDisabled}
            className="px-12 py-4 text-lg"
            aria-label="Process Documents"
          >
            Process Documents
          </Button>
          {isProcessButtonDisabled && !isLoading && (
            <p className="text-center text-gray-500 mt-4">
              Please upload all four documents to proceed
            </p>
          )}
        </div>
      </Card>

      {/* Document Fields Section */}
      <Card className="p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Document Field Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(documentFields).map(([docType, fields]) => (
            <div key={docType} className="bg-gray-50 rounded-lg p-6">
              {/* Document Type Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 capitalize">
                  {docType.replace('_', ' ')}
                </h3>
                <div className="flex items-center">
                  {uploadedFiles[docType as keyof typeof uploadedFiles] ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      Uploaded
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                      Pending
                    </span>
                  )}
                </div>
              </div>

              {/* Document Fields */}
              <div className="space-y-3">
                {fields.map((field, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{field.name}</span>
                      {field.value ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    
                    {editingField === `${docType}-${field.name}` ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={(e) => handleKeyPress(e, docType, field.name)}
                          className="text-sm px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0C4B43] focus:border-transparent flex-1"
                          placeholder="Enter value..."
                          autoFocus
                        />
                        <button
                          onClick={() => handleEditSave(docType, field.name)}
                          className="p-1 text-green-600 hover:text-green-800"
                        >
                          <Check className="w-3 h-3" />
                        </button>
                        <button
                          onClick={handleEditCancel}
                          className="p-1 text-red-600 hover:text-red-800"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className={`text-sm ${field.value ? 'text-gray-800' : 'text-red-500 italic'}`}>
                          {field.value || 'Missing value'}
                        </span>
                        {!field.value && (
                          <button
                            onClick={() => handleEditStart(docType, field.name, field.value)}
                            className="p-1 text-[#0C4B43] hover:text-[#0C4B43]/80"
                            title="Edit missing value"
                          >
                            <Edit3 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ProcessDocuments;