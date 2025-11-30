import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background sutil para destacar a seção */}
      <div className="absolute inset-0 bg-slate-900/20 -z-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Imagem do Mentor */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            {/* Adicionado aspect-ratio para forçar o formato retrato e evitar vazamento */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10 group aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop" 
                alt="Michélle Bonfàntte" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay com gradiente e título */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-8 pt-24">
                <p className="text-amber-400 font-bold text-lg tracking-wider uppercase mb-1">Terapeuta Holística</p>
                <h3 className="text-white text-2xl font-bold">Michélle Bonfàntte</h3>
              </div>
            </div>
            
            {/* Elemento decorativo atrás da foto */}
            <div className="absolute top-4 -left-4 w-full h-full border-2 border-amber-500/30 rounded-3xl -z-10 hidden md:block" />
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-violet-600/10 to-amber-500/10 rounded-3xl -z-10 blur-xl" />
          </motion.div>

          {/* Texto Bio */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-amber-400 font-semibold tracking-wider uppercase text-sm">Sobre a Mentora</span>
              <h2 className="text-4xl font-bold mt-2 mb-6 text-white">
                A Ciência por trás da <span className="text-gradient-gold">Espiritualidade</span>
              </h2>
              
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                <p>
                  Com mais de 15 anos dedicados ao <strong>Estudo Holístico</strong> aplicado à consciência, <strong>uso um método</strong> que une a sabedoria ancestral com a neurociência moderna.
                </p>
                <p>
                  Minha missão não é apenas ensinar você a meditar, mas sim a <strong>reprogramar a assinatura eletromagnética</strong> que você emite para o universo.
                </p>
                <p>
                  Já ajudei <strong>muitas pessoas</strong> a saírem da escassez e acessarem o fluxo natural de prosperidade que é seu direito de nascença.
                </p>
              </div>

              <div className="mt-8 flex gap-8 border-t border-white/10 pt-8">
                <div>
                  <p className="text-3xl font-bold text-white">15+</p>
                  <p className="text-slate-500 text-sm">Anos de Estudo</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">Muitos</p>
                  <p className="text-slate-500 text-sm">Pessoas Impactadas</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">4.9</p>
                  <div className="flex text-amber-400 text-xs mt-1">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-slate-500 text-sm mt-1">Nota Média</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
