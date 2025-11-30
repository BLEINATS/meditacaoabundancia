import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 text-lg tracking-wide";
  
  const variants = {
    primary: "bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] hover:scale-105",
    secondary: "bg-white text-slate-900 hover:bg-slate-200",
    outline: "border border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
