import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PlayCircle, Diamond, Zap } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10">
      
      {/* --- MANDALA QUÂNTICA DE FUNDO (NOVO) --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-30 md:opacity-50">
        {/* Círculo Externo Dourado */}
        <div className="absolute inset-0 border border-amber-500/20 rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="absolute inset-12 border border-violet-500/20 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
        
        {/* Geometria Sagrada Simulada */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-amber-500/10 rotate-45 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-violet-500/10 -rotate-45 animate-pulse delay-75" />
        
        {/* Glow Central */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-amber-500/20 to-violet-600/20 blur-[80px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        
        {/* Badge Superior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-slate-900/80 border border-amber-500/30 mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.2)]"
        >
          <Diamond className="w-4 h-4 text-amber-400 fill-amber-400/20" />
          <span className="text-sm font-bold text-amber-100 tracking-wider uppercase">Jornada de Ativação 5 Dias</span>
        </motion.div>

        {/* Título Principal */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-9xl font-black mb-6 leading-tight drop-shadow-2xl tracking-tighter"
        >
          MEDITAÇÃO <br />
          <span className="relative inline-block">
            <span className="absolute -inset-2 bg-gradient-to-r from-amber-500/20 to-violet-600/20 blur-xl rounded-full"></span>
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              QUÂNTICA
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
        >
          Desbloqueie o <span className="text-white font-bold">Código da Riqueza</span> e reprograme sua frequência vibracional através de 9 ativações guiadas.
        </motion.p>

        {/* Botões de Ação */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a href="#pricing" className="w-full md:w-auto">
            <Button className="w-full md:w-auto min-w-[240px] text-lg py-5 shadow-[0_0_40px_rgba(245,158,11,0.4)] border-t border-white/20">
              <Zap className="w-5 h-5 fill-current" />
              Ativar Minha Abundância
            </Button>
          </a>
        </motion.div>
        
        {/* Elementos Flutuantes Decorativos (Frente) */}
        <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-4 md:left-20 opacity-20 md:opacity-40"
        >
            <Diamond className="w-16 h-16 text-amber-400" />
        </motion.div>
        <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 right-4 md:right-20 opacity-20 md:opacity-40"
        >
            <Sparkles className="w-20 h-20 text-violet-400" />
        </motion.div>

      </div>
    </section>
  );
};
