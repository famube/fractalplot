import React, { useState } from 'react';
import { LSystemConfig, LSystemRule } from '../types';
import { PRESETS } from '../constants';
import { Settings2, Play, RefreshCw, Trash2, Plus, Info } from 'lucide-react';

interface ControlPanelProps {
  config: LSystemConfig;
  onUpdate: (newConfig: LSystemConfig) => void;
  isGenerating: boolean;
  stats?: { segmentCount: number; renderTime: number };
}

const ControlPanel: React.FC<ControlPanelProps> = ({ config, onUpdate, isGenerating, stats }) => {
  const [activeTab, setActiveTab] = useState<'rules' | 'style'>('rules');

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const preset = PRESETS.find(p => p.name === e.target.value);
    if (preset) {
      onUpdate({ ...preset });
    }
  };

  const handleInputChange = (field: keyof LSystemConfig, value: any) => {
    onUpdate({ ...config, [field]: value });
  };

  const handleRuleChange = (index: number, field: keyof LSystemRule, value: string) => {
    const newRules = [...config.rules];
    newRules[index] = { ...newRules[index], [field]: value };
    onUpdate({ ...config, rules: newRules });
  };

  const addRule = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    onUpdate({
      ...config,
      rules: [...config.rules, { id: newId, predecessor: '', successor: '' }]
    });
  };

  const removeRule = (index: number) => {
    const newRules = config.rules.filter((_, i) => i !== index);
    onUpdate({ ...config, rules: newRules });
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-700 w-full md:w-96 overflow-y-auto custom-scrollbar text-sm">
      <div className="p-4 border-b border-slate-700 bg-slate-900 sticky top-0 z-10">
        <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2 mb-4">
          <Settings2 className="w-6 h-6 text-indigo-400" />
          Fractal Plotter
        </h1>
        
        <div className="space-y-2">
          <label className="text-slate-400 text-xs uppercase font-semibold">Carregar Predefinição</label>
          <select 
            className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            onChange={handlePresetChange}
            value={PRESETS.find(p => p.name === config.name) ? config.name : ""}
          >
            <option value="" disabled>Selecione um fractal...</option>
            {PRESETS.map(p => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex border-b border-slate-700">
        <button 
          onClick={() => setActiveTab('rules')}
          className={`flex-1 py-3 font-medium transition-colors ${activeTab === 'rules' ? 'bg-slate-800 text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Gramática
        </button>
        <button 
          onClick={() => setActiveTab('style')}
          className={`flex-1 py-3 font-medium transition-colors ${activeTab === 'style' ? 'bg-slate-800 text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Aparência
        </button>
      </div>

      <div className="p-4 space-y-6 flex-1">
        {activeTab === 'rules' && (
          <>
            <div className="space-y-2">
              <label className="text-slate-400 text-xs uppercase font-semibold flex justify-between">
                Axioma (Início)
                <span className="text-slate-500 cursor-help" title="A string inicial do sistema">
                  <Info className="w-3 h-3" />
                </span>
              </label>
              <input
                type="text"
                value={config.axiom}
                onChange={(e) => handleInputChange('axiom', e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 font-mono text-indigo-300 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="space-y-3">
              <label className="text-slate-400 text-xs uppercase font-semibold flex justify-between items-center">
                Regras de Produção
                <button onClick={addRule} className="text-indigo-400 hover:text-indigo-300 p-1">
                  <Plus className="w-4 h-4" />
                </button>
              </label>
              
              {config.rules.map((rule, idx) => (
                <div key={rule.id} className="flex items-center gap-2 bg-slate-800/50 p-2 rounded border border-slate-700">
                  <input
                    type="text"
                    placeholder="Var"
                    maxLength={1}
                    value={rule.predecessor}
                    onChange={(e) => handleRuleChange(idx, 'predecessor', e.target.value)}
                    className="w-10 bg-slate-900 border border-slate-600 rounded px-2 py-1 font-mono text-center text-yellow-300 focus:border-indigo-500 focus:outline-none"
                  />
                  <span className="text-slate-500">→</span>
                  <input
                    type="text"
                    placeholder="Substituição..."
                    value={rule.successor}
                    onChange={(e) => handleRuleChange(idx, 'successor', e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-600 rounded px-2 py-1 font-mono text-slate-200 focus:border-indigo-500 focus:outline-none"
                  />
                  <button onClick={() => removeRule(idx)} className="text-red-400 hover:text-red-300 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-slate-400 text-xs uppercase font-semibold">Iterações</label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={config.iterations}
                  onChange={(e) => handleInputChange('iterations', parseInt(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-slate-400 text-xs uppercase font-semibold">Ângulo (Graus)</label>
                <input
                  type="number"
                  value={config.angle}
                  onChange={(e) => handleInputChange('angle', parseFloat(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'style' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-slate-400 text-xs uppercase font-semibold">Aleatoriedade (Jitter)</label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="0.5"
                  step="0.01"
                  value={config.randomness}
                  onChange={(e) => handleInputChange('randomness', parseFloat(e.target.value))}
                  className="flex-1 accent-indigo-500"
                />
                <span className="text-slate-300 w-12 text-right">{(config.randomness * 100).toFixed(0)}%</span>
              </div>
              <p className="text-xs text-slate-500">Adiciona variações orgânicas aos ângulos.</p>
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 text-xs uppercase font-semibold">Ângulo Inicial</label>
               <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={config.startAngle}
                  onChange={(e) => handleInputChange('startAngle', parseFloat(e.target.value))}
                  className="flex-1 accent-indigo-500"
                />
                <span className="text-slate-300 w-12 text-right">{config.startAngle}°</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 text-xs uppercase font-semibold">Espessura da Linha</label>
              <input
                  type="number"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={config.lineWidth}
                  onChange={(e) => handleInputChange('lineWidth', parseFloat(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-slate-400 text-xs uppercase font-semibold">Cor da Linha</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.lineColor}
                    onChange={(e) => handleInputChange('lineColor', e.target.value)}
                    className="h-9 w-12 bg-transparent border-0 rounded cursor-pointer"
                  />
                  <input 
                    type="text" 
                    value={config.lineColor}
                    onChange={(e) => handleInputChange('lineColor', e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300 font-mono"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-slate-400 text-xs uppercase font-semibold">Fundo</label>
                 <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={config.backgroundColor}
                    onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                    className="h-9 w-12 bg-transparent border-0 rounded cursor-pointer"
                  />
                  <input 
                    type="text" 
                    value={config.backgroundColor}
                    onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                    className="flex-1 bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {stats && (
        <div className="p-4 bg-slate-800 border-t border-slate-700 text-xs text-slate-400 space-y-1">
          <div className="flex justify-between">
            <span>Segmentos:</span>
            <span className="text-slate-200 font-mono">{stats.segmentCount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Tempo de Render:</span>
            <span className="text-slate-200 font-mono">{stats.renderTime.toFixed(1)}ms</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
