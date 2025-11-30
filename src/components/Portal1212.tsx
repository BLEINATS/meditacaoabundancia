import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Clock, Calendar } from 'lucide-react';

export const Portal1212 = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Fundo Místico com Efeito de Portal */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[100px]" />
        
        {/* Raios de Luz (CSS Puro) */}
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(251,191,36,0.1)_20deg,transparent_40deg,transparent_180deg,rgba(251,191,36,0.1)_200deg,transparent_220deg)] animate-[spin_20s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-6"
          >
            <span className="px-6 py-2 rounded-full border border-amber-500/50 bg-amber-500/10 text-amber-300 font-bold tracking-widest uppercase text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              O Grande Momento
            </span>
          </motion.div>

          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-2 tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            PORTAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500">12/12</span>
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-slate-200 font-light mb-12 leading-relaxed"
          >
            Toda a jornada de 5 dias foi desenhada matematicamente para alinhar sua vibração exatamente para este evento cósmico.
          </motion.p>

          {/* Grid de Destaques do Portal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Calendar className="w-8 h-8 text-amber-400" />,
                title: "Data Limite",
                desc: "A energia estará aberta apenas por 24 horas."
              },
              {
                icon: <Sparkles className="w-8 h-8 text-amber-400" />,
                title: "Pico Energético",
                desc: "O momento exato onde a manifestação é instantânea."
              },
              {
                icon: <Clock className="w-8 h-8 text-amber-400" />,
                title: "Sincronicidade",
                desc: "O encerramento perfeito de um ciclo de escassez."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 + (idx * 0.1) }}
                className="bg-slate-900/60 backdrop-blur-md border border-amber-500/20 p-6 rounded-2xl hover:bg-slate-800/80 transition-colors group"
              >
                <div className="mb-4 p-3 bg-amber-500/10 rounded-xl w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm"
          >
            <p className="text-slate-300 italic">
              "Quem não estiver preparado vibracionalmente quando o portal se abrir, terá que esperar mais um ciclo solar inteiro. <strong className="text-amber-400">Não deixe essa chance passar.</strong>"
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
