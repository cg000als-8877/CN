import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroBg from '../assets/hero.png';

export default function Hero() {
  const name = "Chiranjib Nandi".split("");

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-navy"
    >
      {/* Drifting Blob */}
      <motion.div
        animate={{ 
          x: [0, 50, -30, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.1, 0.9, 1]
        }}
        transition={{ duration: 15, ease: "easeInOut", repeat: Infinity }}
        className="absolute w-[600px] h-[600px] bg-brand-teal/20 rounded-full blur-[80px] pointer-events-none z-0"
        style={{ right: '5%', top: '20%' }}
      />

      {/* Woven Thread Motif */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.path
            key={i}
            d={`M${50 + i * 10} 100 C ${100 + i * 20} 300, ${800 - i * 30} 200, 1000 ${600 + i * 40}`}
            fill="transparent"
            stroke="#C9A24B"
            strokeWidth="1.5"
            strokeOpacity="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 20, repeat: Infinity, ease: "linear" },
              opacity: { duration: 2 }
            }}
            style={{ transform: `scale(1.2) translate(10vw, -10vh)` }}
          />
        ))}
      </svg>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 mt-20 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">
        
        {/* Text Content */}
        <div className="text-center md:text-left flex-1 pt-12">
          {/* Animation 1: Staggered Fade+Rise */}
          <motion.h1 
            className="text-[48px] md:text-[96px] font-heading font-semibold text-white mb-2 leading-none flex flex-wrap justify-center md:justify-start"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.03 } }
            }}
          >
            {name.map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } }
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
          >
            <p className="text-xl md:text-2xl text-brand-accent tracking-[0.05em] font-medium mb-6">
              Senior Merchandiser <span className="text-gray-500 mx-2">·</span> Byzid Apparels Ltd.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
          >
            <p className="text-lg md:text-xl text-gray-300 max-w-xl font-light leading-relaxed">
              12+ Years Driving Knit & Woven Excellence — From Development to Delivery.
            </p>
          </motion.div>
        </div>

        {/* Profile Photo */}
        <motion.div 
          className="relative shrink-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          <div className="w-[240px] h-[240px] rounded-full overflow-hidden border-2 border-brand-accent shadow-[0_0_40px_rgba(201,162,75,0.2)]">
            <img src={heroBg} alt="Chiranjib Nandi" className="w-full h-full object-cover object-top" />
          </div>
        </motion.div>

      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="text-gray-500 hover:text-brand-accent transition-colors flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <ChevronDown size={24} />
        </motion.a>
      </motion.div>
    </section>
  );
}
