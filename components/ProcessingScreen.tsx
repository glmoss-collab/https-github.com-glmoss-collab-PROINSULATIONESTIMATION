
import React, { useState, useEffect } from 'react';

const messages = [
  "Initializing AI Estimator...",
  "Analyzing specification documents...",
  "Identifying insulation requirements...",
  "Scanning drawings for ductwork & piping...",
  "Performing automated takeoff...",
  "Counting fittings and valves...",
  "Compiling line items...",
  "Almost there...",
];

export const ProcessingScreen: React.FC = () => {
    const [message, setMessage] = useState(messages[0]);

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            index = (index + 1) % messages.length;
            setMessage(messages[index]);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-lg shadow-md">
            <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4 animate-spin" style={{borderTopColor: '#2563eb'}}></div>
            <h2 className="text-xl font-semibold text-gray-800">Processing Your Documents</h2>
            <p className="mt-2 text-gray-600">{message}</p>
        </div>
    );
};
