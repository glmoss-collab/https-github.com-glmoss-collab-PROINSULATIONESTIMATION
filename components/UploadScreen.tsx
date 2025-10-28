
import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { DocumentArrowUpIcon } from './icons/DocumentArrowUpIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface UploadScreenProps {
  onFilesSelected: (files: File[]) => void;
  error: string | null;
}

export const UploadScreen: React.FC<UploadScreenProps> = ({ onFilesSelected, error }) => {
  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
    },
  });
  
  const removeFile = (file: File) => {
      setFiles(files.filter(f => f !== file));
  }

  const handleAnalyze = () => {
    onFilesSelected(files);
  };

  return (
    <div className="max-w-3xl mx-auto text-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <SparklesIcon className="mx-auto h-12 w-12 text-primary-500" />
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900">Start Your AI-Powered Estimate</h2>
        <p className="mt-2 text-md text-gray-600">
          Upload your project's PDF specification sheets and drawing pages. The AI will analyze them to create a detailed quote.
        </p>

        <div
          {...getRootProps()}
          className={`mt-6 border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-primary-500'
          }`}
        >
          <input {...getInputProps()} />
          <DocumentArrowUpIcon className="mx-auto h-10 w-10 text-gray-400" />
          {isDragActive ? (
            <p className="mt-2 text-sm text-primary-600">Drop the files here...</p>
          ) : (
            <p className="mt-2 text-sm text-gray-600">Drag & drop files here, or click to select</p>
          )}
          <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG supported</p>
        </div>

        {files.length > 0 && (
          <div className="mt-6 text-left">
            <h3 className="font-medium text-gray-800">Selected Files:</h3>
            <ul className="mt-2 border border-gray-200 rounded-md divide-y divide-gray-200">
              {files.map((file, i) => (
                <li key={i} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                  <div className="w-0 flex-1 flex items-center">
                    <span className="ml-2 flex-1 w-0 truncate">{file.name}</span>
                  </div>
                   <div className="ml-4 flex-shrink-0">
                    <button onClick={() => removeFile(file)} className="font-medium text-red-600 hover:text-red-500">
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
                <strong>Error:</strong> {error}
            </div>
        )}

        <div className="mt-8">
          <button
            onClick={handleAnalyze}
            disabled={files.length === 0}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <SparklesIcon className="h-5 w-5" />
            Analyze Documents & Create Quote
          </button>
        </div>
      </div>
    </div>
  );
};
