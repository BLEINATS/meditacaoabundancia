import React from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Transformation } from './components/Transformation';
import { About } from './components/About';
import { ProgramDetails } from './components/ProgramDetails';
import { Portal1212 } from './components/Portal1212';
import { Testimonials } from './components/Testimonials';
import { Bonuses } from './components/Bonuses';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { AbundanceParticles } from './components/ui/AbundanceParticles'; // NOVO
import { WhatsAppButton } from './components/WhatsAppButton';
import { SalesNotifications } from './components/SalesNotifications';
import { LastChance } from './components/LastChance';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-amber-500/30 relative overflow-x-hidden">
      {/* Camada 1: Fundo Cósmico (Nebulosa) */}
      <BackgroundAnimation />

      {/* Camada 2: Ícones Flutuantes de Abundância (NOVO) */}
      <AbundanceParticles />

      {/* Notificações de Venda (Prova Social) */}
      <SalesNotifications />

      {/* Botão Flutuante do WhatsApp */}
      <WhatsAppButton />

      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-1">
            Abundância<span className="text-amber-400">.Q</span>
          </div>
          <a 
            href="#pricing"
            className="px-6 py-2 rounded-full bg-white/5 hover:bg-amber-500/20 hover:text-amber-400 border border-white/10 hover:border-amber-500/50 text-sm font-medium transition-all duration-300"
          >
            Garantir Oferta
          </a>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main className="relative z-10">
        <Hero />
        <Features />
        <Transformation />
        <ProgramDetails />
        <Portal1212 />
        
        {/* Seção Sobre a Mentora */}
        <About />
        
        <Bonuses />
        <Testimonials />
        <Pricing />
        
        {/* Seção de Última Chance (Urgência) */}
        <LastChance />
        
        <FAQ />
        <FinalCTA />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default App;
