import React, { useState } from 'react';
import ControlPanel from './components/ControlPanel';
import FractalCanvas from './components/FractalCanvas';
import { LSystemConfig, DrawStats } from './types';
import { PRESETS } from './constants';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<LSystemConfig>(PRESETS[0]);
  const [stats, setStats] = useState<DrawStats>({ generationTime: 0, renderTime: 0, segmentCount: 0 });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleUpdate = (newConfig: LSystemConfig) => {
    setConfig(newConfig);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-slate-950 text-slate-200 overflow-hidden">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-700 z-50">
        <h1 className="font-bold text-lg text-indigo-400">L-System Plotter</h1>
        <button onClick={toggleMobileMenu} className="p-2 text-slate-300">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar / Controls */}
      <div className={`
        fixed inset-0 z-40 transform transition-transform duration-300 ease-in-out md:relative md:transform-none md:w-96
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <ControlPanel 
          config={config} 
          onUpdate={handleUpdate} 
          isGenerating={false}
          stats={stats}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative">
        <FractalCanvas config={config} onStatsUpdate={setStats} />
        
        {/* Floating Info Pill (optional aesthetic touch) */}
        <div className="absolute bottom-6 right-6 pointer-events-none opacity-50 hover:opacity-100 transition-opacity hidden md:block">
           <div className="bg-slate-900/80 backdrop-blur px-4 py-2 rounded-full text-xs border border-slate-700 text-slate-400">
              L-System Renderer • React + Canvas
           </div>
        </div>
      </main>

      {/* Mobile Overlay to close menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
