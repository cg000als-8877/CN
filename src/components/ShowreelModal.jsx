import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function ShowreelModal({ isOpen, onClose }) {
  // Prevent scrolling when modal is open
  if (isOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'unset';
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-12 backdrop-blur-sm"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
          >
            <X size={32} />
          </button>
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-6xl aspect-video bg-dark-surface rounded-xl overflow-hidden shadow-2xl relative"
          >
            {/* Placeholder for iframe */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-gray-900 to-black">
              <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center mb-6">
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2" />
              </div>
              <h3 className="text-2xl text-white font-bold mb-2">Showreel 2026</h3>
              <p className="text-gray-400">Embed Vimeo or YouTube iframe here.</p>
            </div>
            
            {/* Actual embed example (commented out) */}
            {/* <iframe 
              src="https://player.vimeo.com/video/123456789?autoplay=1&title=0&byline=0&portrait=0" 
              className="absolute inset-0 w-full h-full" 
              frameBorder="0" 
              allow="autoplay; fullscreen; picture-in-picture" 
              allowFullScreen 
            /> */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
