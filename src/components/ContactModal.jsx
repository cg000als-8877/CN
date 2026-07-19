import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MessageCircle, MapPin, Briefcase } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-dark-surface/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors z-10"
            >
              <X size={20} />
            </button>

            <div className="p-8 md:p-10">
              {/* Header / Identity */}
              <div className="mb-8 mt-2">
                <h2 className="text-3xl font-bold text-white mb-3">Chiranjib Nandi</h2>
                <div className="flex items-center gap-3 text-blue-400 font-medium mb-3">
                  <Briefcase size={18} />
                  <span className="text-lg">Senior Merchandiser</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <MapPin size={18} />
                  <span>Currently at <strong className="text-white">Byzid Apparels Ltd.</strong></span>
                </div>
              </div>

              <div className="w-full h-px bg-white/10 mb-8" />

              {/* Contact Links */}
              <div className="space-y-4">
                <a href="mailto:knitwoven89@gmail.com" className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/30 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">Email</p>
                    <p className="text-white font-medium text-base">knitwoven89@gmail.com</p>
                  </div>
                </a>

                <a href="https://wa.me/8801813785662" target="_blank" rel="noreferrer" className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 group-hover:scale-110 group-hover:bg-green-500/30 transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">WhatsApp</p>
                    <p className="text-white font-medium text-base">+88 01813785662</p>
                  </div>
                </a>

                <div className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/5 cursor-default group">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-all">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-500 uppercase tracking-widest font-semibold mb-1">WeChat</p>
                    <p className="text-white font-medium text-base">ChiranjibN</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
