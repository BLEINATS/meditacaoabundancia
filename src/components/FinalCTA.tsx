import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';

export const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-amber-900/20 to-slate-950" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-amber-500/30 p-12 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.1)]"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Você está a uma decisão de <br />
            <span className="text-gradient-gold">Mudar Sua Vida</span>
          </h2>
          
          <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
            Não deixe para depois o que o seu eu do futuro agradeceria por ter começado hoje. O portal da abundância está aberto.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#pricing" className="w-full sm:w-auto">
              <Button className="w-full text-lg py-6 shadow-xl shadow-amber-500/20">
                Sim, Quero Minha Abundância
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
          </div>
          
          <p className="mt-6 text-sm text-slate-500">
            Garantia de 7 dias • Acesso Imediato • Pagamento Seguro
          </p>
        </motion.div>
      </div>
    </section>
  );
};
