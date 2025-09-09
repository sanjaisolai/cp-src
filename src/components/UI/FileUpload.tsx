import React, { useState, useRef } from 'react';
import { Upload, FileText, Check } from 'lucide-react';
import IconWrapper from './IconWrapper';

interface FileUploadProps {
  label: string;
  accept?: string;
  onFileSelect: (file: File | null) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ label, accept = '.pdf,.jpg,.png', onFileSelect }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleAreaClick = () => {
    inputRef.current?.click();
  };

  const handleAreaKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isDragOver
            ? 'border-green-400 bg-green-50'
            : selectedFile
            ? 'border-green-300 bg-green-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleAreaClick}
        tabIndex={0}
        role="button"
        aria-label={label}
        onKeyDown={handleAreaKeyDown}
      >
        {selectedFile ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="flex items-center space-x-2 text-green-600">
              <Check className="w-5 h-5" />
              <IconWrapper size="w-8 h-8">
                <FileText />
              </IconWrapper>
            </div>
            <p className="text-sm text-gray-600">{selectedFile.name}</p>
            <button
              onClick={e => { e.stopPropagation(); handleFileSelect(null); }}
              className="text-xs text-gray-500 hover:text-gray-700"
              tabIndex={0}
              aria-label="Remove file"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-2">
            <IconWrapper size="w-8 h-8">
              <Upload />
            </IconWrapper>
            <p className="text-sm text-gray-600">Drop your file here or click to browse</p>
            <p className="text-xs text-gray-500">Supported formats: PDF, JPG, PNG</p>
          </div>
        )}
        <input
          type="file"
          accept={accept}
          onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
          className="hidden"
          ref={inputRef}
          tabIndex={-1}
        />
      </div>
    </div>
  );
};

export default FileUpload;