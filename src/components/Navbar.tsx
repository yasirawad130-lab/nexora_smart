import { motion } from 'motion/react';
import { useNavigation } from '../NavigationContext';
import { Cpu, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { setPage, currentPage } = useNavigation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-950/20 backdrop-blur-sm px-10 py-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setPage('home')}
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-500">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white uppercase">
            NEXORA <span className="text-blue-500">SMART</span>
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button 
            onClick={() => setPage('home')}
            className={`transition-colors hover:text-white ${currentPage === 'home' ? 'text-blue-400' : 'text-slate-400'}`}
          >
            Home
          </button>
          <button 
            onClick={() => setPage('about')}
            className={`transition-colors hover:text-white ${currentPage === 'about' ? 'text-blue-400' : 'text-slate-400'}`}
          >
            About Us
          </button>
          <button className="px-6 py-2 rounded-full border border-slate-700 hover:border-blue-500 transition-all text-[10px] font-bold uppercase tracking-widest text-slate-100">
            Contact Sales
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-300" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full glass bg-slate-900 p-6 flex flex-col gap-4 border-t border-white/5"
        >
          <button onClick={() => { setPage('home'); setIsOpen(false); }}>Home</button>
          <button onClick={() => { setPage('about'); setIsOpen(false); }}>About Us</button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold">Free Audit</button>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
