
import React from 'react';

interface QuoteModalProps {
  quoteText: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ quoteText, onClose }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(quoteText);
    // You could add a small notification here
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity z-50 flex items-center justify-center">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Generated Quote</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto">
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono bg-gray-50 p-4 rounded-md">
            {quoteText}
          </pre>
        </div>
        <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
            <button
                type="button"
                onClick={handleCopy}
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
                Copy to Clipboard
            </button>
            <button
                type="button"
                onClick={onClose}
                className="inline-flex justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
                Close
            </button>
        </div>
      </div>
    </div>
  );
};
