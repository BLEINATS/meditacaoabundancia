import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const buyers = [
  { name: "Fernanda O.", loc: "São Paulo, SP", time: "há 2 minutos" },
  { name: "Ricardo M.", loc: "Rio de Janeiro, RJ", time: "há 5 minutos" },
  { name: "Patrícia S.", loc: "Belo Horizonte, MG", time: "há 12 minutos" },
  { name: "Lucas B.", loc: "Curitiba, PR", time: "há 1 minuto" },
  { name: "Juliana A.", loc: "Salvador, BA", time: "há 8 minutos" },
  { name: "Camila R.", loc: "Porto Alegre, RS", time: "agora" },
];

export const SalesNotifications = () => {
  const [currentBuyer, setCurrentBuyer] = useState<number | null>(null);

  useEffect(() => {
    // Inicia o ciclo de notificações
    const interval = setInterval(() => {
      // Escolhe um comprador aleatório
      const randomIndex = Math.floor(Math.random() * buyers.length);
      setCurrentBuyer(randomIndex);

      // Esconde após 4 segundos
      setTimeout(() => {
        setCurrentBuyer(null);
      }, 4000);
    }, 300000); // 300.000 ms = 5 minutos (Intervalo solicitado)

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {currentBuyer !== null && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          className="fixed bottom-24 left-4 z-40 max-w-[300px] bg-slate-900/90 backdrop-blur-md border border-green-500/30 p-4 rounded-2xl shadow-2xl shadow-black/50 flex items-center gap-4 pointer-events-none"
        >
          <div className="bg-green-500/20 p-2 rounded-full shrink-0">
            <CheckCircle className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <p className="text-white text-sm font-bold">
              {buyers[currentBuyer].name} acabou de entrar!
            </p>
            <p className="text-slate-400 text-xs">
              {buyers[currentBuyer].loc} • {buyers[currentBuyer].time}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
