import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Infinity as InfinityIcon, Zap, ShieldCheck, Gem, Crown, Sun, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-10 h-10 text-white" />,
    title: "Neuro-Riqueza",
    description: "Substitua crenças de escassez por sinapses neurais de prosperidade inevitável.",
    color: "from-violet-500 to-fuchsia-600"
  },
  {
    icon: <InfinityIcon className="w-10 h-10 text-white" />,
    title: "Campo Unificado",
    description: "Acesse o campo de infinitas possibilidades onde o dinheiro é apenas energia.",
    color: "from-cyan-500 to-blue-600"
  },
  {
    icon: <Sun className="w-10 h-10 text-white" />,
    title: "Frequência Solar",
    description: "Eleve sua vibração para 528Hz e torne-se um ímã natural de oportunidades.",
    color: "from-amber-400 to-orange-500"
  },
  {
    icon: <Gem className="w-10 h-10 text-white" />,
    title: "Blindagem Áurica",
    description: "Proteja sua nova frequência contra inveja e drenos energéticos externos.",
    color: "from-emerald-400 to-green-600"
  }
];

export const Features = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-slate-900/40 backdrop-blur-sm border border-white/5 p-8 rounded-3xl hover:bg-slate-800/60 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Efeito de Borda Brilhante no Hover */}
              <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              {/* Ícone "Joia" */}
              <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} p-0.5 mb-6 shadow-lg group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-shadow duration-500`}>
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-20`} />
                    {feature.icon}
                </div>
                {/* Brilho no topo do ícone */}
                <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-glow animate-pulse">
                    <Sparkles className="w-3 h-3 text-slate-900" />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-amber-100 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
