
import React, { useState } from 'react';
import { ItemType, DuctInput, PipeInput } from '../types';
import { PlusIcon } from './icons/PlusIcon';
import { calculateDuctInsulation, calculatePipeInsulation } from '../services/calculationService';
import { PIPE_SIZES, PIPE_THICKNESSES, DUCT_FACINGS, DUCT_THICKNESSES, PIPE_MATERIALS } from '../constants';

interface QuoteFormProps {
  onAddItem: (item: any) => void;
}

const defaultDuctInput: DuctInput = {
    width: 24, height: 18, length: 100, thickness: 1.5, facing: 'FSK',
    fittings: { elbows: 0, tees: 0, reducers: 0 }
};

const defaultPipeInput: PipeInput = {
    pipeSize: '2', length: 100, thickness: 1.0, material: 'fiberglass', facing: 'ASJ',
    fittings: { elbows90: 0, elbows45: 0, tees: 0, valves: 0, flanges: 0 }
};

export const QuoteForm: React.FC<QuoteFormProps> = ({ onAddItem }) => {
  const [itemType, setItemType] = useState<ItemType>(ItemType.Duct);
  const [ductInput, setDuctInput] = useState<DuctInput>(defaultDuctInput);
  const [pipeInput, setPipeInput] = useState<PipeInput>(defaultPipeInput);

  const handleDuctChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDuctInput(prev => ({ ...prev, [name]: name === 'facing' ? value : parseFloat(value) || 0 }));
  };

  const handleDuctFittingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDuctInput(prev => ({ ...prev, fittings: { ...prev.fittings, [name]: parseInt(value) || 0 } }));
  };
  
  const handlePipeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPipeInput(prev => ({ ...prev, [name]: (name === 'pipeSize' || name === 'material' || name === 'facing') ? value : parseFloat(value) || 0 }));
  };

  const handlePipeFittingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPipeInput(prev => ({ ...prev, fittings: { ...prev.fittings, [name]: parseInt(value) || 0 } }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemType === ItemType.Duct) {
      onAddItem(calculateDuctInsulation(ductInput));
    } else {
      onAddItem(calculatePipeInsulation(pipeInput));
    }
  };
  
  const renderDuctForm = () => (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Width (in)</label>
          <input type="number" name="width" value={ductInput.width} onChange={handleDuctChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Height (in)</label>
          <input type="number" name="height" value={ductInput.height} onChange={handleDuctChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Length (ft)</label>
          <input type="number" name="length" value={ductInput.length} onChange={handleDuctChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">Thickness (in)</label>
            <select name="thickness" value={ductInput.thickness} onChange={handleDuctChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                {DUCT_THICKNESSES.map(t => <option key={t} value={t}>{t}"</option>)}
            </select>
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">Facing</label>
            <select name="facing" value={ductInput.facing} onChange={handleDuctChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                {DUCT_FACINGS.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
        </div>
      </div>
      <h4 className="text-md font-semibold text-gray-800 mt-4 mb-2">Fittings (count)</h4>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Elbows</label>
          <input type="number" name="elbows" value={ductInput.fittings.elbows} onChange={handleDuctFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Tees</label>
          <input type="number" name="tees" value={ductInput.fittings.tees} onChange={handleDuctFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Reducers</label>
          <input type="number" name="reducers" value={ductInput.fittings.reducers} onChange={handleDuctFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
      </div>
    </>
  );

  const renderPipeForm = () => (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Pipe Size (IPS)</label>
          <select name="pipeSize" value={pipeInput.pipeSize} onChange={handlePipeChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
            {PIPE_SIZES.map(s => <option key={s} value={s}>{s}"</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Length (ft)</label>
          <input type="number" name="length" value={pipeInput.length} onChange={handlePipeChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">Thickness (in)</label>
            <select name="thickness" value={pipeInput.thickness} onChange={handlePipeChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
                {PIPE_THICKNESSES.map(t => <option key={t} value={t}>{t}"</option>)}
            </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Material</label>
          <select name="material" value={pipeInput.material} onChange={handlePipeChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm">
            {PIPE_MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>
      <h4 className="text-md font-semibold text-gray-800 mt-4 mb-2">Fittings (count)</h4>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">90° Elbows</label>
          <input type="number" name="elbows90" value={pipeInput.fittings.elbows90} onChange={handlePipeFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">45° Elbows</label>
          <input type="number" name="elbows45" value={pipeInput.fittings.elbows45} onChange={handlePipeFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Tees</label>
          <input type="number" name="tees" value={pipeInput.fittings.tees} onChange={handlePipeFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Valves</label>
          <input type="number" name="valves" value={pipeInput.fittings.valves} onChange={handlePipeFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Flanges</label>
          <input type="number" name="flanges" value={pipeInput.fittings.flanges} onChange={handlePipeFittingsChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
        </div>
      </div>
    </>
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Add Line Item</h3>
      <form onSubmit={handleSubmit}>
        <div className="flex space-x-4 mb-4 border-b border-gray-200">
          <button type="button" onClick={() => setItemType(ItemType.Duct)} className={`py-2 px-4 text-sm font-medium rounded-t-lg ${itemType === ItemType.Duct ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}>
            Ductwork
          </button>
          <button type="button" onClick={() => setItemType(ItemType.Pipe)} className={`py-2 px-4 text-sm font-medium rounded-t-lg ${itemType === ItemType.Pipe ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500 hover:text-gray-700'}`}>
            Piping
          </button>
        </div>
        
        <div className="space-y-4">
          {itemType === ItemType.Duct ? renderDuctForm() : renderPipeForm()}
        </div>
        
        <div className="mt-6 flex justify-end">
          <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
            <PlusIcon className="h-5 w-5" />
            Add Item to Quote
          </button>
        </div>
      </form>
    </div>
  );
};
