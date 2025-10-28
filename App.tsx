import React, { useState } from 'react';
import { LineItem, ProjectInfo } from './types';
import { QuoteForm } from './components/QuoteForm';
import { LineItemsList } from './components/LineItemsList';
import { QuoteSummary } from './components/QuoteSummary';
import { QuoteModal } from './components/QuoteModal';
import { generateQuote, processAiTakeoff } from './services/calculationService';
import { processProjectDocuments } from './services/geminiService';
import { UploadScreen } from './components/UploadScreen';
import { ProcessingScreen } from './components/ProcessingScreen';
import { ChevronLeftIcon } from './components/icons/ChevronLeftIcon';

type AppState = 'upload' | 'processing' | 'review';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('upload');
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>({ projectName: '', customerName: '', customerCompany: '', projectLocation: '' });
  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [analysisSummary, setAnalysisSummary] = useState('');
  const [scopeOfWork, setScopeOfWork] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [generatedQuote, setGeneratedQuote] = useState('');

  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;
    setAppState('processing');
    setError(null);
    try {
      const result = await processProjectDocuments(files);
      setProjectInfo(result.projectInfo);
      setAnalysisSummary(result.analysisSummary);
      setScopeOfWork(result.scopeOfWork);
      const calculatedItems = processAiTakeoff(result.takeoffItems);
      setLineItems(calculatedItems);
      setAppState('review');
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAppState('upload');
    }
  };
  
  const handleStartOver = () => {
      setLineItems([]);
      setProjectInfo({ projectName: '', customerName: '', customerCompany: '', projectLocation: '' });
      setAnalysisSummary('');
      setScopeOfWork([]);
      setError(null);
      setAppState('upload');
  };

  const handleAddItem = (item: LineItem) => {
    setLineItems(prev => [...prev, item]);
  };

  const handleDeleteItem = (id: string) => {
    setLineItems(prev => prev.filter(item => item.id !== id));
  };
  
  const handleGenerateQuote = () => {
    const quoteText = generateQuote(projectInfo, lineItems, scopeOfWork);
    setGeneratedQuote(quoteText);
    setShowQuoteModal(true);
  };
  
  const renderContent = () => {
    switch (appState) {
      case 'upload':
        return <UploadScreen onFilesSelected={handleFilesSelected} error={error} />;
      case 'processing':
        return <ProcessingScreen />;
      case 'review':
        return (
          <>
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">Project Information</h3>
                    <button onClick={handleStartOver} className="inline-flex items-center gap-2 px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                        <ChevronLeftIcon className="h-4 w-4" />
                        Start Over
                    </button>
                </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Project Name</label>
                  <input type="text" value={projectInfo.projectName} onChange={(e) => setProjectInfo(p => ({...p, projectName: e.target.value}))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-gray-700">Project Location</label>
                  <input type="text" value={projectInfo.projectLocation} onChange={(e) => setProjectInfo(p => ({...p, projectLocation: e.target.value}))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                  <input type="text" value={projectInfo.customerName} onChange={(e) => setProjectInfo(p => ({...p, customerName: e.target.value}))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer Company</label>
                  <input type="text" value={projectInfo.customerCompany} onChange={(e) => setProjectInfo(p => ({...p, customerCompany: e.target.value}))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm" />
                </div>
              </div>
               {analysisSummary && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
                    <h4 className="text-sm font-semibold text-blue-800">AI Analysis & Assumptions</h4>
                    <p className="text-sm text-blue-700 mt-2 whitespace-pre-wrap">{analysisSummary}</p>
                </div>
               )}
            </div>
            <QuoteForm onAddItem={handleAddItem} />
            <LineItemsList items={lineItems} onDeleteItem={handleDeleteItem} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">AI HVAC Insulation Estimator</h1>
          <p className="text-sm text-gray-500">Upload project documents to automatically generate a quote.</p>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className={appState === 'review' ? 'pb-24' : ''}>
            {renderContent()}
        </div>
      </main>

      {appState === 'review' && <QuoteSummary items={lineItems} onGenerateQuote={handleGenerateQuote} />}
      {showQuoteModal && <QuoteModal quoteText={generatedQuote} onClose={() => setShowQuoteModal(false)} />}
    </div>
  );
};

export default App;
