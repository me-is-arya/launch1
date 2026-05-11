import React, { useState, useEffect, useMemo } from 'react';

/**
 * CHRONOS OBSERVABILITY DASHBOARD
 * 
 * TASK:
 * 1. This component renders 10,000+ transaction points.
 * 2. It's CURRENTLY LAGGY. 
 * 3. Optimize the render loop.
 * 4. Implement a Canvas-based fallback or a highly optimized SVG layer.
 */

interface Transaction {
  id: string;
  x: number;
  y: number;
  value: number;
  timestamp: number;
}

export const ObservabilityMap: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Simulation: 1000 events every 100ms
  useEffect(() => {
    const interval = setInterval(() => {
      const newTransactions = Array.from({ length: 100 }).map(() => ({
        id: Math.random().toString(36).substring(7),
        x: Math.random() * 800,
        y: Math.random() * 600,
        value: Math.random() * 1000,
        timestamp: Date.now()
      }));

      setTransactions(prev => [...prev, ...newTransactions].slice(-10000));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // BUG: This render is extremely expensive
  return (
    <div className="relative w-full h-[600px] bg-slate-950 overflow-hidden border border-slate-800 rounded-lg">
      <div className="absolute top-4 left-4 z-10 font-mono text-xs text-emerald-400">
        Active Transactions: {transactions.length}
      </div>
      
      {/* 
          PROBLEM: Rendering 10k DOM nodes is killing the main thread.
          TODO: Optimize this.
      */}
      <svg className="w-full h-full">
        {transactions.map(tx => (
          <circle
            key={tx.id}
            cx={tx.x}
            cy={tx.y}
            r={2}
            fill="#10b981"
            className="opacity-50"
          />
        ))}
      </svg>
    </div>
  );
};
