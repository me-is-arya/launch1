import React from 'react';
import { ObservabilityMap } from './ObservabilityMap';
import { Activity, ShieldCheck, Cpu } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen p-8 space-y-8">
      <header className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-mono font-bold tracking-tighter uppercase flex items-center gap-2">
            <Activity className="h-6 w-6 text-emerald-500" />
            CHRONOS_CONTROL
          </h1>
          <p className="text-slate-500 font-mono text-xs mt-1 uppercase tracking-widest">
            Real-time Distributed Ledger Observability
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">Auth_Active</span>
          </div>
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 flex items-center gap-2">
            <Cpu className="h-4 w-4 text-blue-500" />
            <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">Node_Count: 1</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 gap-8">
        <section className="space-y-4">
          <h2 className="text-sm font-mono font-bold uppercase text-slate-400">Live Traffic Visualization</h2>
          <ObservabilityMap />
        </section>
        
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg">
            <h3 className="font-mono text-xs font-bold uppercase text-slate-500 mb-4 tracking-widest">Protocol Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-400 uppercase">Latency</span>
                <span className="text-emerald-400">0.042ms</span>
              </div>
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-400 uppercase">Throughput</span>
                <span className="text-blue-400">14.2 GB/s</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-lg">
            <h3 className="font-mono text-xs font-bold uppercase text-slate-500 mb-4 tracking-widest">Sync Health</h3>
            <p className="text-[10px] font-mono text-slate-400 leading-relaxed italic">
              "Vector clocks merged. No conflicts detected in current session window."
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
