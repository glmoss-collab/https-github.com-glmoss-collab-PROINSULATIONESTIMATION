import React from 'react';
import { LineItem } from '../types';
import { formatCurrency } from '../utils';

interface QuoteSummaryProps {
  items: LineItem[];
  onGenerateQuote: () => void;
}

export const QuoteSummary: React.FC<QuoteSummaryProps> = ({ items, onGenerateQuote }) => {
  const materialTotal = items.reduce((sum, item) => sum + item.material_cost + item.accessories_cost, 0);
  const laborTotal = items.reduce((sum, item) => sum + item.labor_cost, 0);
  const subtotal = materialTotal + laborTotal;

  const markedUpMaterial = materialTotal * 1.18;
  const markedUpLabor = laborTotal * 1.12;
  const markedUpSubtotal = markedUpMaterial + markedUpLabor;
  const overheadProfit = markedUpSubtotal * 0.10;
  const grandTotal = markedUpSubtotal + overheadProfit;

  return (
    <div className="sticky bottom-0 bg-white/80 backdrop-blur-sm border-t border-gray-200 p-4 mt-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 text-sm">
          <div>
            <span className="font-medium text-gray-500">Subtotal: </span>
            <span className="font-semibold text-gray-800">{formatCurrency(subtotal)}</span>
          </div>
          <div>
            <span className="font-medium text-gray-500">Material (+18%): </span>
            <span className="font-semibold text-gray-800">{formatCurrency(markedUpMaterial)}</span>
          </div>
          <div>
            <span className="font-medium text-gray-500">Labor (+12%): </span>
            <span className="font-semibold text-gray-800">{formatCurrency(markedUpLabor)}</span>
          </div>
           <div>
            <span className="font-medium text-gray-500">O&P (+10%): </span>
            <span className="font-semibold text-gray-800">{formatCurrency(overheadProfit)}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-600">Quote Total</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(grandTotal)}</p>
          </div>
          <button
            onClick={onGenerateQuote}
            disabled={items.length === 0}
            className="px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Generate Quote
          </button>
        </div>
      </div>
    </div>
  );
};
