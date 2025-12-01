import React from 'react';
import { X, Check, Crown, Zap } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (plan: 'single' | 'subscription') => void;
  logoIdToUnlock: string | null;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onSelectPlan, logoIdToUnlock }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
        >
          <X size={24} />
        </button>

        <div className="p-8 text-center border-b border-slate-800">
          <h2 className="text-3xl font-bold text-white mb-2">Desbloquea tu Logo Profesional</h2>
          <p className="text-slate-400">Elige cómo quieres obtener tu diseño y descargarlo en alta resolución.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Single Purchase Option */}
          <div className="p-8 border-b md:border-b-0 md:border-r border-slate-800 hover:bg-slate-800/30 transition-colors flex flex-col">
            <div className="flex-1">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-400">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Pago Único</h3>
              <p className="text-slate-400 text-sm mb-6">Paga solo por lo que necesitas.</p>
              
              <div className="text-4xl font-bold text-white mb-6">
                2€ <span className="text-lg text-slate-500 font-normal">/ logo</span>
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-slate-300 text-sm">
                  <Check size={16} className="text-green-500" />
                  Descarga en Alta Resolución
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-sm">
                  <Check size={16} className="text-green-500" />
                  Uso comercial incluido
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-sm">
                  <Check size={16} className="text-green-500" />
                  Fondo transparente
                </li>
              </ul>
            </div>

            <button
              onClick={() => onSelectPlan('single')}
              className="w-full py-3 rounded-xl bg-slate-800 text-white font-bold border border-slate-700 hover:bg-slate-700 hover:border-slate-600 transition-all"
            >
              Pagar 2€
            </button>
          </div>

          {/* Subscription Option */}
          <div className="p-8 relative bg-gradient-to-b from-slate-800/50 to-transparent flex flex-col">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
              Mejor Valor
            </div>
            
            <div className="flex-1">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center mb-4 text-white shadow-lg shadow-orange-500/20">
                <Crown size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Suscripción PRO</h3>
              <p className="text-amber-200/60 text-sm mb-6">Ahorra y crea tu marca.</p>
              
              <div className="text-4xl font-bold text-white mb-2">
                1€ <span className="text-lg text-slate-500 font-normal">/ mes</span>
              </div>
              <div className="text-sm text-green-400 font-medium mb-6 bg-green-500/10 inline-block px-2 py-1 rounded border border-green-500/20">
                ¡1er logo del mes GRATIS!
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-white text-sm font-medium">
                  <div className="bg-green-500 rounded-full p-0.5"><Check size={12} className="text-slate-900" /></div>
                  1 Logo GRATIS cada mes
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-sm">
                  <Check size={16} className="text-amber-500" />
                  Acceso prioritario a generación
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-sm">
                  <Check size={16} className="text-amber-500" />
                  Soporte Premium
                </li>
              </ul>
            </div>

            <button
              onClick={() => onSelectPlan('subscription')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all"
            >
              Suscribirse por 1€
            </button>
            <p className="text-center text-xs text-slate-500 mt-3">Cancela cuando quieras.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;