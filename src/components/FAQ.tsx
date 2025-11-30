import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const questions = [
  {
    q: "Nunca meditei antes, vou conseguir fazer?",
    a: "Sim! As meditações são 100% guiadas. Você só precisa colocar os fones de ouvido, fechar os olhos e seguir a minha voz. É projetado para iniciantes e avançados."
  },
  {
    q: "Preciso de quanto tempo por dia?",
    a: "As sessões duram entre 15 a 20 minutos. É o tempo ideal para reprogramar o subconsciente sem atrapalhar sua rotina diária."
  },
  {
    q: "Como recebo o acesso?",
    a: "Imediatamente após a confirmação do pagamento, você receberá um e-mail com seu login e senha para nossa área de membros exclusiva."
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem 7 dias de garantia incondicional. Se sentir que não é para você, basta enviar um e-mail e devolvemos 100% do seu investimento, sem perguntas."
  },
  {
    q: "Posso ouvir dormindo?",
    a: "Sim! O Bônus 'Sleep Programming' foi feito exatamente para isso. Porém, as 9 meditações principais recomendamos fazer acordado para maior eficácia consciente."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative max-w-3xl mx-auto px-4 z-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Dúvidas <span className="text-gradient-gold">Frequentes</span>
        </h2>
      </div>

      <div className="space-y-4">
        {questions.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="border border-white/10 rounded-xl bg-slate-900/30 backdrop-blur-sm overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
            >
              <span className="font-bold text-slate-200 text-lg">{item.q}</span>
              {openIndex === idx ? (
                <Minus className="w-5 h-5 text-amber-400 shrink-0" />
              ) : (
                <Plus className="w-5 h-5 text-slate-400 shrink-0" />
              )}
            </button>
            
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-slate-400 leading-relaxed border-t border-white/5">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
