import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export const BackgroundAnimation = () => {
  // OTIMIZAÇÃO CRÍTICA:
  // Geramos as partículas dentro de um useMemo para que os valores aleatórios
  // sejam calculados APENAS UMA VEZ na montagem do componente.
  // Isso previne re-renderizações infinitas e travamentos no framer-motion.
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map(() => ({
      id: Math.random().toString(36).substr(2, 9),
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.3,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5,
      size: Math.random() * 4 + 2,
      moveY: Math.random() * -100
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-slate-950">
      {/* --- CAMADA 1: GRADIENTE VIVO (NEBULOSA) --- */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-violet-900/40 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[80vw] h-[80vw] bg-amber-600/30 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-[40%] left-[30%] w-[60vw] h-[60vw] bg-indigo-900/30 rounded-full blur-[120px]" />
      </div>

      {/* --- CAMADA 2: PARTÍCULAS DE OURO (FLUTUANTES) --- */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-amber-400"
          initial={{
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            opacity: p.opacity,
            scale: p.scale,
          }}
          animate={{
            top: [null, `${p.moveY}vh`], // Sobe suavemente
            opacity: [null, 0.8, 0], // Pisca
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: "0 0 8px rgba(251, 191, 36, 0.8)", // Glow forte
          }}
        />
      ))}

      {/* --- CAMADA 3: GRID QUÂNTICO (SUTIL) --- */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
};
