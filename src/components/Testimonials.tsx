import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Ana Silva",
    role: "Empresária",
    content: "Eu estava travada financeiramente há anos. No terceiro dia da meditação, fechei um contrato que pagou todo o meu ano. É inexplicável, apenas funciona.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Carlos Mendes",
    role: "Trader",
    content: "A clareza mental que ganhei é absurda. Minha ansiedade sumiu e meus resultados no mercado melhoraram 300% em duas semanas.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Juliana Costa",
    role: "Terapeuta",
    content: "Indico para todos os meus pacientes. A combinação das frequências com a guiança vocal é a ferramenta mais poderosa de desbloqueio que já vi.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  }
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Histórias Reais de <span className="text-gradient-gold">Transformação</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Veja o que acontece quando você alinha sua frequência com a abundância.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="bg-slate-900/40 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:bg-slate-800/40 transition-colors relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-amber-500/20" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/30"
                />
                <div>
                  <h4 className="text-white font-bold">{item.name}</h4>
                  <p className="text-amber-400 text-xs uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
              
              <p className="text-slate-300 italic leading-relaxed">"{item.content}"</p>
              
              <div className="mt-6 flex text-amber-400 text-xs">
                {[1,2,3,4,5].map(star => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
