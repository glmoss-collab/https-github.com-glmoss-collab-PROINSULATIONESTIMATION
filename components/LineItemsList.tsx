import React from 'react';
import { LineItem, ItemType } from '../types';
import { TrashIcon } from './icons/TrashIcon';
import { formatCurrency } from '../utils';

interface LineItemsListProps {
  items: LineItem[];
  onDeleteItem: (id: string) => void;
}

export const LineItemsList: React.FC<LineItemsListProps> = ({ items, onDeleteItem }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-medium text-gray-900">No Items Added Yet</h3>
        <p className="mt-1 text-sm text-gray-500">Use the form above to add insulation items to your quote.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h3 className="text-xl font-semibold text-gray-900 p-6">Quote Items</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total LF</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Material Cost</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Labor Cost</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Total Cost</th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Delete</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {item.type === ItemType.Duct ? `Duct ${item.duct_size}` : `Pipe ${item.pipe_size}"`}
                  </div>
                  <div className="text-sm text-gray-500">{item.insulation_type}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500">{item.total_with_waste_lf.toFixed(1)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500">{formatCurrency(item.material_cost + item.accessories_cost)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-500">{formatCurrency(item.labor_cost)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-gray-900">{formatCurrency(item.total_cost)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => onDeleteItem(item.id)} className="text-red-600 hover:text-red-900">
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
