import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Lock, Timer } from 'lucide-react';
import { Button } from './ui/Button';

export const LastChance = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Fundo de Alerta */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-red-950/20 to-slate-950" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-slate-900/80 border border-red-500/30 rounded-3xl p-8 md:p-12 shadow-[0_0_60px_rgba(220,38,38,0.1)] text-center">
          
          {/* Badge de Urgência */}
          <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-400 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-8 border border-red-500/20 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
            <span>Última Chamada de 2024</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Você vai mesmo arriscar passar a virada do ano com a <span className="text-red-500">mesma energia?</span>
          </h2>

          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            O Portal 12/12 é um evento cósmico que não espera por ninguém. Se você não alinhar sua frequência agora, levará os mesmos bloqueios, as mesmas dívidas e a mesma ansiedade para 2025. <br/><br/>
            <strong className="text-white text-xl">
              Não é apenas sobre mais uma meditação. É sobre como será a sua energia para o próximo ano...
            </strong>
          </p>

          {/* Barra de Progresso de Vagas */}
          <div className="max-w-lg mx-auto mb-10">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span className="text-slate-400">Vagas Preenchidas</span>
              <span className="text-red-400">71%</span>
            </div>
            <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                initial={{ width: "0%" }}
                whileInView={{ width: "71%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-red-600 to-red-400 relative"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px] animate-[move_1s_linear_infinite]" />
              </motion.div>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Restam apenas <span className="text-white font-bold">algumas vagas</span> com o bônus de limpeza energética.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
             <a href="#pricing">
                <Button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-900/40 w-full md:w-auto px-12 py-5 text-xl">
                  QUERO GARANTIR MINHA VAGA
                </Button>
             </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Timer className="w-4 h-4" />
              <span>Oferta expira em breve</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              <span>Checkout Seguro</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
