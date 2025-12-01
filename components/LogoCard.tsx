import React from 'react';
import { Download, Lock, CreditCard, Sparkles } from 'lucide-react';
import { GeneratedLogo } from '../types';

interface LogoCardProps {
  logo: GeneratedLogo;
  isSubscribed: boolean;
  hasFreeCredit: boolean;
  onUnlock: (logoId: string) => void;
}

const LogoCard: React.FC<LogoCardProps> = ({ logo, isSubscribed, hasFreeCredit, onUnlock }) => {
  const handleDownload = () => {
    if (!logo.isUnlocked) {
      onUnlock(logo.id);
      return;
    }
    
    const link = document.createElement('a');
    link.href = logo.imageUrl;
    link.download = `brand-genius-${logo.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`group relative rounded-xl overflow-hidden border transition-all duration-300 shadow-lg ${
      logo.isUnlocked 
        ? 'bg-slate-800 border-slate-700 hover:border-cyan-500 hover:shadow-cyan-500/10' 
        : 'bg-slate-900 border-slate-800 hover:border-slate-600'
    }`}>
      <div className="aspect-square relative overflow-hidden bg-white/5 p-4 flex items-center justify-center">
        {/* Main Image */}
        <img 
          src={logo.imageUrl} 
          alt="Logo Generado" 
          className={`w-full h-full object-contain transition-transform duration-500 ${logo.isUnlocked ? 'group-hover:scale-105 filter-none' : 'blur-sm scale-95 opacity-50'}`}
        />

        {/* Locked Overlay */}
        {!logo.isUnlocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/40 backdrop-blur-sm z-10">
            <Lock className="text-slate-400 mb-2" size={32} />
            <p className="text-white font-bold text-sm mb-3">Diseño Bloqueado</p>
            <button
              onClick={() => onUnlock(logo.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
                isSubscribed && hasFreeCredit
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-300 hover:to-orange-400 shadow-lg shadow-amber-500/20'
                  : 'bg-cyan-600 text-white hover:bg-cyan-500'
              }`}
            >
              {isSubscribed && hasFreeCredit ? (
                <>
                  <Sparkles size={14} />
                  Canjear Gratis (Suscripción)
                </>
              ) : (
                <>
                  <CreditCard size={14} />
                  Desbloquear (2€)
                </>
              )}
            </button>
          </div>
        )}
        
        {/* Unlocked Overlay Actions */}
        {logo.isUnlocked && (
          <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
            <button 
              onClick={handleDownload}
              className="px-4 py-2 bg-white text-slate-900 rounded-full font-bold hover:bg-cyan-400 transition-colors flex items-center gap-2"
              title="Descargar PNG"
            >
              <Download size={16} />
              Descargar
            </button>
          </div>
        )}
      </div>
      
      <div className="p-4 bg-slate-800/50">
        <div className="flex justify-between items-center mb-1">
          <div className="text-xs text-slate-400 font-mono">
            {new Date(logo.timestamp).toLocaleTimeString()}
          </div>
          {logo.isUnlocked && (
            <span className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20">
              Pagado
            </span>
          )}
        </div>
        <p className="text-sm text-slate-300 line-clamp-1 text-xs opacity-70">
          {logo.prompt}
        </p>
      </div>
    </div>
  );
};

export default LogoCard;