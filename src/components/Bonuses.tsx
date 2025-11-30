import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Coins, CheckCircle } from 'lucide-react';

export const Bonuses = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute inset-0 bg-slate-900/50 -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-amber-400 font-bold tracking-widest uppercase text-sm"
          >
            Presentes para Você
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold mt-2 mb-4 text-white"
          >
            Bônus <span className="text-gradient-gold">Exclusivos</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Ao garantir sua vaga hoje, você recebe gratuitamente duas ferramentas poderosas para acelerar seus resultados.
          </p>
        </div>

        {/* Grid de Bônus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Bônus 1: Limpeza Pessoal */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative bg-slate-950 border border-white/10 rounded-3xl p-8 hover:border-amber-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
          >
            <div className="absolute top-4 right-4 bg-green-500/10 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/20">
              100% GRÁTIS
            </div>

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-6 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-8 h-8 text-slate-900" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-200 transition-colors">
              Limpeza Energética Pessoal
            </h3>
            
            <div className="flex items-center gap-2 mb-4 text-sm">
              <span className="text-slate-500">Vendido separadamente por:</span>
              <span className="text-red-400 line-through font-semibold">R$ 117,00</span>
            </div>

            <p className="text-slate-400 leading-relaxed mb-6 border-t border-white/5 pt-4">
              Um processo profundo para remover miasmas, inveja, olho gordo e energias estagnadas que drenam sua vitalidade diária. Restaure seu brilho natural.
            </p>

            <div className="flex items-center gap-2 text-amber-400 text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              <span>Limpeza em alta frequência</span>
            </div>
          </motion.div>

          {/* Bônus 2: Limpeza Financeira */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative bg-slate-950 border border-white/10 rounded-3xl p-8 hover:border-violet-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]"
          >
            <div className="absolute top-4 right-4 bg-green-500/10 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/20">
              100% GRÁTIS
            </div>

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-violet-500/20 group-hover:scale-110 transition-transform duration-300">
              <Coins className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-200 transition-colors">
              Limpeza Energética Financeira
            </h3>
            
            <div className="flex items-center gap-2 mb-4 text-sm">
              <span className="text-slate-500">Vendido separadamente por:</span>
              <span className="text-red-400 line-through font-semibold">R$ 117,00</span>
            </div>

            <p className="text-slate-400 leading-relaxed mb-6 border-t border-white/5 pt-4">
              Desbloqueie os canais da prosperidade. Esta limpeza foca em remover votos de pobreza, crenças de escassez e traumas relacionados ao dinheiro.
            </p>

            <div className="flex items-center gap-2 text-violet-400 text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              <span>Reprogramação Subconsciente</span>
            </div>
          </motion.div>

        </div>

        {/* Total Value Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-8 py-3">
            <span className="text-slate-400 mr-2">Valor Total dos Bônus:</span>
            <span className="text-2xl font-bold text-white decoration-amber-500 underline decoration-2 underline-offset-4">R$ 234,00</span>
            <span className="ml-2 text-green-400 font-bold">(GRÁTIS HOJE)</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
