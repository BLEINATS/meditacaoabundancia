import React from 'react';
import { Instagram, Youtube, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Abundância<span className="text-amber-400">.Q</span></h3>
            <p className="text-slate-400">
              Sua jornada para a liberdade financeira começa na mente. Transforme sua vibração, transforme sua vida.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">Sobre o Método</a></li>
              <li><a href="#testimonials" className="hover:text-amber-400 transition-colors">Depoimentos</a></li>
              <li><a href="#program" className="hover:text-amber-400 transition-colors">Cronograma</a></li>
              <li><a href="#pricing" className="hover:text-amber-400 transition-colors">Garantir Vaga</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <div className="flex gap-4 mb-4">
              <a 
                href="https://instagram.com/michele.astrologa" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-amber-500 hover:text-slate-900 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/5551992208617" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-green-500 hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a 
                href="mailto:michele.astrologa@gmail.com" 
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <a href="mailto:michele.astrologa@gmail.com" className="block text-slate-400 text-sm mb-1 hover:text-amber-400 transition-colors">
              michele.astrologa@gmail.com
            </a>
            <a href="https://wa.me/5551992208617" target="_blank" rel="noopener noreferrer" className="block text-amber-400 text-sm font-bold hover:text-amber-300 transition-colors">
              +55 (51) 99220-8617
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; 2025 Meditação Quântica da Abundância. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
