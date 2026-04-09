import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass m-4 rounded-3xl">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 bg-gradient-to-br from-seagreen-main to-seagreen-dark rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-seagreen-main/20 overflow-hidden group">
              <div className="absolute inset-0 bg-white/10 skew-x-12 translate-x-full group-hover:translate-x-[-150%] transition-transform duration-700" />
              <span className="relative z-10 italic">K</span>
            </div>
            <span className="text-lg font-display font-semibold text-slate-900 tracking-tight">Super Killo</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-xs font-semibold text-slate-500 hover:text-seagreen-main transition-colors uppercase tracking-widest">Features</a>
            <a href="#how-it-works" className="text-xs font-semibold text-slate-500 hover:text-seagreen-main transition-colors uppercase tracking-widest">How it Works</a>
            <a href="#download" className="btn-primary py-2 px-6 text-xs rounded-xl">Download App</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-xl"
        >
          <a href="#features" onClick={() => setIsOpen(false)} className="block text-base font-medium text-slate-600 py-2">Features</a>
          <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block text-base font-medium text-slate-600 py-2">How it Works</a>
          <a href="#download" onClick={() => setIsOpen(false)} className="block btn-primary text-center">Download App</a>
        </motion.div>
      )}
    </nav>
  );
}
