import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ContactModal from './ContactModal';

export default function Navbar() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
      
      <header className="fixed top-0 left-0 right-0 z-50 py-6 bg-transparent pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center pointer-events-auto">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white drop-shadow-[0_4px_20px_rgba(0,0,0,1)]">
            CHIRANJIB<span className="text-gray-400"> NANDI</span>
          </Link>
          <nav className="flex items-center gap-8">
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="px-6 py-2.5 bg-black/30 hover:bg-black/50 border border-white/20 text-white text-sm font-semibold rounded-full transition-all duration-300 backdrop-blur-md hover:scale-105 shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
            >
              Contact With Me
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
