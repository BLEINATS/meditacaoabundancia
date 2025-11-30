import React from 'react';
import { motion } from 'framer-motion';
import { Check, AlertCircle, Lock, Sparkles, QrCode, CreditCard, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

export const Pricing = () => {
  // Link para pagamento ou contato direto de venda
  const phoneNumber = "5551992208617";
  
  // Mensagens personalizadas para cada método
  const msgPix = encodeURIComponent("Olá! Quero garantir minha vaga na Jornada da Abundância via PIX.");
  const msgCard = encodeURIComponent("Olá! Quero garantir minha vaga na Jornada da Abundância parcelado no Cartão em 3x.");
  
  const linkPix = `https://wa.me/${phoneNumber}?text=${msgPix}`;
  const linkCard = `https://wa.me/${phoneNumber}?text=${msgCard}`;

  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">Invista na Sua <span className="text-gradient-gold">Evolução</span></h2>
          <p className="text-slate-300 max-w-2xl mx-auto font-medium">
            Uma oportunidade única para acessar o conhecimento que pode mudar sua realidade financeira para sempre.
          </p>
        </div>

        <div className="max-w-lg mx-auto relative">
            {/* Glow Effect Atrás do Card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-violet-600 rounded-3xl blur opacity-40 animate-pulse" />
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="relative bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-12 shadow-2xl"
            >
              <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 text-xs font-bold px-4 py-2 rounded-bl-2xl rounded-tr-2xl shadow-lg shadow-amber-500/20">
                OFERTA LIMITADA
              </div>

              <div className="text-center mb-8 mt-4 md:mt-0">
                <p className="text-slate-400 line-through text-lg mb-2">De R$ 227,00</p>
                
                {/* Preço Responsivo */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2">
                  <span className="text-xl md:text-3xl text-slate-300">Por apenas</span>
                  <div className="flex items-baseline">
                    <span className="text-5xl md:text-6xl font-bold text-white drop-shadow-md">R$ 187</span>
                    <span className="text-lg md:text-xl text-slate-300">,00</span>
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center gap-2 bg-red-500/10 text-red-400 px-4 py-2 rounded-full text-sm border border-red-500/20">
                  <AlertCircle className="w-4 h-4" />
                  <span>Desconto válido até 05/12</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {[
                  { text: "Faça qts vezes quiser durante toda a jornada", highlight: false },
                  { text: "9 Meditações Guiadas em Alta Qualidade", highlight: false },
                  { text: "Acompanhamento da sua Evolução", highlight: false },
                  { text: "Bônus: Limpeza Energética nos 10 Primeiros", highlight: true }
                ].map((item, i) => (
                  <li 
                    key={i} 
                    className={`flex items-start gap-3 text-sm md:text-base ${item.highlight ? 'bg-amber-500/10 p-3 rounded-xl border border-amber-500/20' : ''}`}
                  >
                    <div className={`p-1 rounded-full mt-0.5 shrink-0 ${item.highlight ? 'bg-amber-500/20' : 'bg-green-500/20'}`}>
                      {item.highlight ? (
                        <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-amber-400 animate-pulse" />
                      ) : (
                        <Check className="w-3 h-3 md:w-4 md:h-4 text-green-400" />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className={item.highlight ? 'text-amber-200 font-bold' : 'text-slate-300'}>
                        {item.text}
                      </span>
                      {item.highlight && (
                        <span className="text-[10px] text-amber-500 uppercase tracking-wider font-bold mt-1">
                          🔥 Restam poucas vagas
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Botões de Pagamento */}
              <div className="space-y-3 mb-8">
                <p className="text-center text-slate-400 text-xs uppercase tracking-widest font-bold mb-2">Escolha como pagar</p>
                
                {/* Botão PIX */}
                <a href={linkPix} target="_blank" rel="noopener noreferrer" className="block w-full group">
                  <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white p-4 rounded-xl transition-all duration-300 shadow-lg shadow-green-900/20 flex items-center justify-between border border-green-500/20">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                        <QrCode className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs text-green-100 font-medium uppercase tracking-wide">Acesso Imediato</div>
                        <div className="text-lg font-bold leading-none">Pagar via PIX</div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </a>

                {/* Botão Cartão */}
                <a href={linkCard} target="_blank" rel="noopener noreferrer" className="block w-full group">
                  <div className="relative overflow-hidden bg-slate-800 hover:bg-slate-700 border border-white/10 hover:border-amber-500/30 text-white p-4 rounded-xl transition-all duration-300 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-amber-500/10 p-2 rounded-lg">
                        <CreditCard className="w-6 h-6 text-amber-400" />
                      </div>
                      <div className="text-left">
                        <div className="text-xs text-slate-400 font-medium uppercase tracking-wide">Cartão de Crédito</div>
                        <div className="text-lg font-bold leading-none">Parcelar em até 3x</div>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-amber-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 text-slate-500 text-sm border-t border-white/5 pt-6">
                <Lock className="w-4 h-4" />
                <span>Pagamento 100% Seguro</span>
              </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};
