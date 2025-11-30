import React from 'react';
import { motion } from 'framer-motion';

const cards = [
  {
    title: "Desbloqueio Financeiro",
    subtitle: "Elimine a Escassez",
    description: "Dissolva os bloqueios subconscientes que impedem o dinheiro de fluir para sua vida. Sinta a liberdade de não se preocupar com contas.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop",
    delay: 0
  },
  {
    title: "Paz Inabalável",
    subtitle: "Controle Emocional",
    description: "Aprenda a manter sua vibração elevada mesmo diante do caos. A verdadeira riqueza começa com a tranquilidade interior.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop",
    delay: 0.2
  },
  {
    title: "Manifestação Acelerada",
    subtitle: "Poder Quântico",
    description: "Domine a arte de colapsar a função de onda e trazer seus desejos do campo das ideias para a realidade material.",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop",
    delay: 0.4
  }
];

export const Transformation = () => {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 font-semibold tracking-wider uppercase text-sm">Sua Nova Realidade</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
            O Que Você Vai <span className="text-gradient-gold">Vivenciar</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: card.delay }}
              className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-90" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-amber-400 text-sm font-bold tracking-wider uppercase mb-2 block">
                    {card.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
                  <p className="text-slate-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {card.description}
                  </p>
                  
                  <div className="mt-6 h-1 w-12 bg-amber-500 rounded-full group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
