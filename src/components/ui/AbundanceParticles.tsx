import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Diamond, Gem, Crown, Infinity as InfinityIcon, Sun, Sparkles } from 'lucide-react';

export const AbundanceParticles = () => {
  // Criamos uma coleção de ícones de poder
  const icons = [Diamond, Gem, Crown, InfinityIcon, Sun, Sparkles];
  
  // Geramos posições aleatórias fixas para evitar re-renderizações
  const floatingIcons = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => {
      const Icon = icons[i % icons.length];
      return {
        id: i,
        Icon,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 20 + 15, // Tamanho entre 15px e 35px
        duration: Math.random() * 10 + 10, // Duração lenta (10-20s)
        delay: Math.random() * 5,
        color: Math.random() > 0.5 ? 'text-amber-500/20' : 'text-violet-500/20'
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {floatingIcons.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.color}`}
          initial={{ 
            top: `${item.top}%`, 
            left: `${item.left}%`, 
            opacity: 0, 
            scale: 0.5,
            rotate: 0 
          }}
          animate={{ 
            top: [`${item.top}%`, `${item.top - 10}%`, `${item.top}%`], // Flutua para cima e volta
            opacity: [0, 0.6, 0], // Aparece e desaparece
            scale: [0.5, 1, 0.5],
            rotate: [0, 45, -45, 0]
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay
          }}
        >
          <item.Icon size={item.size} strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
};
