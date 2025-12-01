import React, { useState } from 'react';
import { Sparkles, Dice5, Loader2, ArrowRight } from 'lucide-react';
import { STYLES, COLOR_PALETTES, NICHES } from '../constants';
import { LogoConfig, GeneratorState } from '../types';

interface GeneratorFormProps {
  onGenerate: (config: LogoConfig) => void;
  onBrainstorm: () => Promise<string>;
  state: GeneratorState;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate, onBrainstorm, state }) => {
  const [brandName, setBrandName] = useState('');
  const [selectedNiche, setSelectedNiche] = useState(NICHES[0]);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0].id);
  const [selectedColor, setSelectedColor] = useState(COLOR_PALETTES[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;
    
    // Find full color value
    const colorVal = COLOR_PALETTES.find(c => c.id === selectedColor)?.value || 'black and white';
    const styleVal = STYLES.find(s => s.id === selectedStyle)?.label || 'Minimalist';

    onGenerate({
      brandName,
      niche: selectedNiche,
      style: styleVal,
      colorPalette: colorVal
    });
  };

  const handleMagicName = async () => {
    const name = await onBrainstorm();
    if (name) setBrandName(name);
  };

  const isGenerating = state === GeneratorState.GENERATING_IDEA || state === GeneratorState.GENERATING_IMAGE;

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Brand Name Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="block text-sm font-medium text-slate-300 uppercase tracking-wider">
              Nombre de la Marca
            </label>
            <button
              type="button"
              onClick={handleMagicName}
              disabled={isGenerating}
              className="text-xs flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors disabled:opacity-50"
            >
              {state === GeneratorState.GENERATING_IDEA ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Dice5 size={14} />
              )}
              Sugerir Nombre
            </button>
          </div>
          <div className="relative">
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="ej. Lumina, Aura, Velox..."
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl px-4 py-4 text-xl font-semibold text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none transition-colors"
            />
            {!brandName && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm pointer-events-none hidden md:block">
                Escribe algo...
              </div>
            )}
          </div>
        </div>

        {/* Niche Selection */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-300 uppercase tracking-wider">
            Nicho de Mercado
          </label>
          <div className="flex flex-wrap gap-2">
            {NICHES.map((niche) => (
              <button
                key={niche}
                type="button"
                onClick={() => setSelectedNiche(niche)}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${
                  selectedNiche === niche
                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                {niche}
              </button>
            ))}
          </div>
        </div>

        {/* Style Grid */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-300 uppercase tracking-wider">
            Estilo Visual
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {STYLES.map((style) => {
              const Icon = style.icon;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setSelectedStyle(style.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all text-center group ${
                    selectedStyle === style.id
                      ? 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-500 shadow-lg shadow-indigo-500/10'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <Icon 
                    size={24} 
                    className={`transition-colors ${selectedStyle === style.id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`} 
                  />
                  <span className={`text-sm font-medium ${selectedStyle === style.id ? 'text-white' : 'text-slate-400'}`}>
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Palette */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-300 uppercase tracking-wider">
            Paleta de Colores
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {COLOR_PALETTES.map((palette) => (
              <button
                key={palette.id}
                type="button"
                onClick={() => setSelectedColor(palette.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  selectedColor === palette.id
                    ? 'bg-slate-800 border-cyan-500'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className={`w-4 h-4 rounded-full ${
                  palette.id === 'monochrome' ? 'bg-gradient-to-tr from-black to-white border border-slate-600' :
                  palette.id === 'vibrant' ? 'bg-gradient-to-tr from-cyan-400 to-purple-500' :
                  palette.id === 'pastel' ? 'bg-gradient-to-tr from-pink-200 to-blue-200' :
                  palette.id === 'navy-gold' ? 'bg-gradient-to-tr from-blue-900 to-yellow-600' :
                  palette.id === 'earth' ? 'bg-gradient-to-tr from-green-700 to-orange-700' :
                  'bg-gradient-to-tr from-blue-600 to-pink-600'
                }`} />
                <span className={`text-sm ${selectedColor === palette.id ? 'text-white' : 'text-slate-400'}`}>
                  {palette.label.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!brandName.trim() || isGenerating}
          className={`w-full py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
            brandName.trim() && !isGenerating
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-xl shadow-cyan-500/20 transform hover:-translate-y-0.5'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          {state === GeneratorState.GENERATING_IMAGE ? (
            <>
              <Loader2 className="animate-spin" />
              Diseñando Logo...
            </>
          ) : (
            <>
              <Sparkles className={brandName.trim() ? "fill-white text-white" : ""} />
              Generar Logo
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default GeneratorForm;