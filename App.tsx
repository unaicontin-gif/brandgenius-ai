import React, { useState } from 'react';
import { Hexagon, LayoutGrid, Crown } from 'lucide-react';
import GeneratorForm from './components/GeneratorForm';
import LogoCard from './components/LogoCard';
import PricingModal from './components/PricingModal';
import { generateBrandIdea, generateLogoImage } from './services/geminiService';
import { GeneratedLogo, GeneratorState, LogoConfig } from './types';

const App: React.FC = () => {
  const [generatedLogos, setGeneratedLogos] = useState<GeneratedLogo[]>([]);
  const [status, setStatus] = useState<GeneratorState>(GeneratorState.IDLE);
  const [error, setError] = useState<string | null>(null);

  // Subscription & Payment State
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [monthlyFreeCredit, setMonthlyFreeCredit] = useState(0); // 1 = has credit, 0 = used
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [selectedLogoId, setSelectedLogoId] = useState<string | null>(null);

  const handleBrainstorm = async (): Promise<string> => {
    setStatus(GeneratorState.GENERATING_IDEA);
    setError(null);
    try {
      const idea = await generateBrandIdea();
      setStatus(GeneratorState.IDLE);
      return idea.name;
    } catch (e: any) {
      console.error(e);
      setError("No se pudo sugerir un nombre. Por favor intenta de nuevo.");
      setStatus(GeneratorState.ERROR);
      return '';
    }
  };

  const handleGenerate = async (config: LogoConfig) => {
    setStatus(GeneratorState.GENERATING_IMAGE);
    setError(null);

    try {
      const { imageUrl, prompt } = await generateLogoImage(
        config.brandName,
        config.niche,
        config.style,
        config.colorPalette
      );

      const newLogo: GeneratedLogo = {
        id: Date.now().toString(),
        imageUrl,
        prompt,
        timestamp: Date.now(),
        isUnlocked: false // Default to locked
      };

      setGeneratedLogos(prev => [newLogo, ...prev]);
      setStatus(GeneratorState.SUCCESS);
    } catch (e: any) {
      console.error(e);
      setError("No se pudo generar el logo. Intenta con diferentes palabras clave.");
      setStatus(GeneratorState.ERROR);
    }
  };

  // Payment Handlers
  const handleUnlockRequest = (logoId: string) => {
    setSelectedLogoId(logoId);
    
    // Auto-unlock if subscribed and has credit
    if (isSubscribed && monthlyFreeCredit > 0) {
      // confirm use of credit? For UX speed, we might just do it or confirm.
      // Let's open modal to let them choose "Use Credit" implicitly or upgrading logic?
      // Actually simpler: if they have credit, just ask to confirm via a simple window confirm
      // or custom small modal. For now, let's just use the Pricing Modal logic but adapting it.
      // Better flow: Open pricing modal. If subscribed, show "Claim Free".
      
      // Since the prompt asks for specific pricing flows, let's open the modal always unless already unlocked.
      setIsPricingModalOpen(true);
    } else {
      setIsPricingModalOpen(true);
    }
  };

  const handleSelectPlan = (plan: 'single' | 'subscription') => {
    if (!selectedLogoId) return;

    if (plan === 'subscription') {
      // Mock Subscription Payment
      setIsSubscribed(true);
      
      // If they just subscribed, they get 1 credit immediately.
      // If they were already subscribed (re-subscribing?), logic might vary, 
      // but assuming they are new to sub:
      if (!isSubscribed) {
         setMonthlyFreeCredit(1);
         // Auto-use credit for the current logo?
         // Yes, "primer logo le salga gratis".
         // So we decrease credit and unlock.
         setMonthlyFreeCredit(0);
         unlockLogo(selectedLogoId);
         alert("¡Suscripción activada! Tu primer logo es gratis.");
      } else {
        alert("Ya tienes una suscripción activa.");
      }
    } else {
      // Single Purchase
      unlockLogo(selectedLogoId);
      alert("¡Pago de 2€ realizado con éxito!");
    }
    
    setIsPricingModalOpen(false);
    setSelectedLogoId(null);
  };

  const unlockLogo = (id: string) => {
    setGeneratedLogos(prev => prev.map(logo => 
      logo.id === id ? { ...logo, isUnlocked: true } : logo
    ));
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white selection:bg-cyan-500/30">
      
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-800 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-cyan-400">
            <Hexagon className="fill-cyan-900/40" strokeWidth={2.5} size={28} />
            <span className="font-bold text-xl tracking-tight text-white">BrandGenius<span className="text-cyan-500">.ai</span></span>
          </div>
          <div className="flex items-center gap-4">
             {isSubscribed ? (
               <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/50 rounded-full text-amber-500 text-xs font-bold uppercase tracking-wide">
                 <Crown size={14} className="fill-amber-500" />
                 Plan Pro
               </div>
             ) : (
               <button 
                 onClick={() => { setSelectedLogoId(null); setIsPricingModalOpen(true); }}
                 className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
               >
                 Precios
               </button>
             )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold uppercase tracking-wide mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
            Potenciado por Gemini 2.5
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
            Diseña la identidad de tu marca <br className="hidden md:block" /> en segundos.
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            ¿Aún no sabes qué vas a vender? No hay problema. Genera nombres de marca únicos y logos minimalistas y modernos al instante.
          </p>
        </div>

        {/* Generator Form */}
        <div className="w-full mb-24 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
          <GeneratorForm 
            onGenerate={handleGenerate} 
            onBrainstorm={handleBrainstorm} 
            state={status} 
          />
          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg text-center max-w-2xl mx-auto">
              {error}
            </div>
          )}
        </div>

        {/* Results Gallery */}
        {generatedLogos.length > 0 && (
          <div className="w-full animate-in fade-in duration-700">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <LayoutGrid className="text-cyan-500" />
                <h2 className="text-2xl font-bold text-white">Tus Diseños</h2>
              </div>
              {isSubscribed && (
                 <span className="text-xs text-slate-400">
                   Créditos Gratis: <span className="text-white font-bold">{monthlyFreeCredit}</span>
                 </span>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {generatedLogos.map((logo) => (
                <LogoCard 
                  key={logo.id} 
                  logo={logo} 
                  isSubscribed={isSubscribed}
                  hasFreeCredit={monthlyFreeCredit > 0}
                  onUnlock={handleUnlockRequest}
                />
              ))}
            </div>
          </div>
        )}

      </main>

      {/* Pricing Modal */}
      <PricingModal 
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        onSelectPlan={handleSelectPlan}
        logoIdToUnlock={selectedLogoId}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} BrandGenius AI. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;