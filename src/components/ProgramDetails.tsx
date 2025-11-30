import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, Eye, Magnet, Zap, ArrowRight } from 'lucide-react';

const programDays = [
  {
    day: "01",
    title: "Limpeza Energética",
    subtitle: "Profunda",
    desc: "Removendo bloqueios do passado e limpando o terreno mental.",
    icon: <Sparkles className="w-8 h-8 text-white" />,
    gradient: "from-cyan-500 to-blue-600",
    shadow: "shadow-cyan-500/20"
  },
  {
    day: "02",
    title: "Sintonizando a",
    subtitle: "Frequência",
    desc: "Alinhamento vibracional com a energia da riqueza e prosperidade.",
    icon: <Activity className="w-8 h-8 text-white" />,
    gradient: "from-violet-500 to-purple-600",
    shadow: "shadow-violet-500/20"
  },
  {
    day: "03",
    title: "Visualização",
    subtitle: "Holográfica",
    desc: "Criando sua nova realidade no campo quântico com clareza HD.",
    icon: <Eye className="w-8 h-8 text-white" />,
    gradient: "from-fuchsia-500 to-pink-600",
    shadow: "shadow-fuchsia-500/20"
  },
  {
    day: "04",
    title: "Gratidão",
    subtitle: "Magnética",
    desc: "O segredo matemático para multiplicar o que você já tem.",
    icon: <Magnet className="w-8 h-8 text-white" />,
    gradient: "from-rose-500 to-red-600",
    shadow: "shadow-rose-500/20"
  },
  {
    day: "05",
    title: "O Salto",
    subtitle: "Quântico",
    desc: "Integração total, colapso de onda e manifestação acelerada.",
    icon: <Zap className="w-8 h-8 text-white" />,
    gradient: "from-amber-400 to-yellow-600",
    shadow: "shadow-amber-500/20"
  },
];

export const ProgramDetails = () => {
  return (
    <section id="program" className="py-24 relative overflow-hidden">
      {/* Elementos de Fundo Decorativos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-slate-950 -z-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-amber-400 font-semibold tracking-[0.2em] uppercase text-sm"
          >
            Cronograma da Evolução
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mt-4 text-white"
          >
            5 Dias para o <span className="text-gradient-gold">Despertar</span>
          </motion.h2>
        </div>

        {/* Grid de Cards Modernos */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {programDays.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] min-h-[320px] rounded-3xl bg-slate-900/40 backdrop-blur-md border border-white/10 overflow-hidden hover:bg-slate-800/60 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Barra de Gradiente Superior */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${item.gradient}`} />
              
              {/* Conteúdo do Card */}
              <div className="p-8 h-full flex flex-col relative z-10">
                
                {/* Cabeçalho do Card: Dia + Ícone */}
                <div className="flex justify-between items-start mb-8">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Sessão</span>
                    <span className="text-3xl font-black text-white/20 group-hover:text-white/40 transition-colors">
                      {item.day}
                    </span>
                  </div>
                  
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg ${item.shadow} group-hover:scale-110 transition-transform duration-500`}>
                    {item.icon}
                  </div>
                </div>

                {/* Título e Descrição */}
                <div className="mt-auto">
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-amber-100 transition-colors">
                    {item.title}
                  </h3>
                  <h3 className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${item.gradient} mb-4`}>
                    {item.subtitle}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm font-medium border-t border-white/5 pt-4">
                    {item.desc}
                  </p>
                </div>

                {/* Seta Decorativa (Hover) */}
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                  <ArrowRight className="w-5 h-5 text-white/50" />
                </div>
              </div>

              {/* Efeito de Glow no Fundo (Hover) */}
              <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${item.gradient} rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
