import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import ShowreelModal from '../components/ShowreelModal';
import StatsStrip from '../components/StatsStrip';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Brands from '../components/Brands';
import Expertise from '../components/Expertise';
import heroImage from '../assets/hero.png';
import heroMobileImage from '../assets/hero-mobile.png';

const navLinks = [
  { label: 'About', target: 'about' },
  { label: 'Education', target: 'education' },
  { label: 'Experience', target: 'experience' },
  { label: 'Buyer Handled', target: 'buyers' },
  { label: 'Expertise', target: 'expertise' }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('about');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, {
      rootMargin: '-20% 0px -70% 0px'
    });

    const sectionIds = navLinks.map(link => link.target);
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <ShowreelModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Hero Section */}
      <section className="relative min-h-screen lg:min-h-0 w-full flex flex-col lg:block items-center justify-start pb-10 lg:pb-16 overflow-hidden pt-16 lg:pt-0">
        {/* Desktop Ambient Glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-20 pointer-events-none hidden lg:block">
           <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] mix-blend-screen" />
           <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] mix-blend-screen" />
        </div>

        {/* Desktop 21:9 Background Photo */}
        <div className="absolute top-0 left-0 w-full hidden lg:block pointer-events-none overflow-hidden aspect-[21/9]">
           <img 
             src={heroImage} 
             alt="Chiranjib Nandi" 
             className="w-full h-full object-cover object-top drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] opacity-95" 
           />
           {/* Bottom gradient fade so it blends into the dark background naturally */}
           <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-dark-bg to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row-reverse items-center justify-center mt-0 lg:pt-[28vw] xl:pt-[26vw]">
          
          {/* Mobile Photo Column (HIDDEN ON DESKTOP) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="flex-1 w-full max-w-md relative lg:hidden mt-4"
          >
            <div className="relative w-full aspect-[2/3] flex items-end justify-center">
               <div className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full top-10" />
               <img 
                 src={heroMobileImage} 
                 alt="Chiranjib Nandi Mobile" 
                 className="relative w-full h-full object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10" 
               />
               
               {/* Floating Glass Widget */}
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 1.2, duration: 0.8 }}
                 className="absolute bottom-32 -left-2 px-6 py-4 bg-dark-surface/60 backdrop-blur-xl border border-white/10 rounded-2xl z-30 shadow-2xl"
               >
                  <p className="text-3xl font-black text-white mb-1">12+</p>
                  <p className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">Years<br/>Experience</p>
               </motion.div>
            </div>
            {/* Gradient fade to blend photo and text on mobile */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent z-20 pointer-events-none" />
          </motion.div>

          {/* Text Content (Centered Everywhere) */}
          <div className="flex-1 flex flex-col items-center text-center w-full relative z-30 -mt-24 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-6 lg:mb-8 inline-flex items-center gap-3 px-5 py-2.5 bg-dark-surface/80 border border-white/10 rounded-full backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
              <span className="text-[11px] md:text-xs font-semibold tracking-[0.2em] text-gray-300 uppercase">Senior Merchandiser</span>
            </motion.div>

            <div className="flex flex-col items-center justify-center mb-8 lg:mb-10 relative w-full">
              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                className="text-[14vw] sm:text-[12vw] lg:text-[7vw] font-black text-white tracking-tighter leading-[0.9] z-10 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
              >
                CHIRANJIB
              </motion.h1>
              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="text-[14vw] sm:text-[12vw] lg:text-[7vw] font-black tracking-tighter leading-[0.9] text-gray-400 z-0 relative -mt-2 lg:-mt-4 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
              >
                NANDI
              </motion.h1>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-lg text-gray-300 lg:text-gray-100 mb-10 lg:mb-12 max-w-xl font-medium leading-relaxed tracking-wide drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]"
            >
              12+ Years Driving Knit & Woven Excellence — From Development to Delivery.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center justify-center gap-6"
            >
              <a 
                href="https://drive.google.com/file/d/1r6JLdD_ShkadDuyKEmKB8Wt9GdQAKHM4/view?usp=sharing" 
                target="_blank" 
                rel="noreferrer" 
                className="relative group px-10 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Download CV
                </span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-gray-200 to-white transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
              </a>
            </motion.div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="relative mt-16 flex flex-col items-center gap-4 hidden lg:flex opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-[10px] font-bold tracking-[0.3em] text-white uppercase rotate-90 mb-10">Scroll</span>
          <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
            <motion.div 
              className="w-full h-1/2 bg-white"
              animate={{ y: [-24, 48] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Work Section */}
      <section id="work" className="pt-4 lg:pt-8 pb-16 lg:pb-24 px-6 md:px-12 max-w-[1600px] mx-auto min-h-screen">
        <StatsStrip />
        
        {/* Navigation Tags */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 sticky top-24 z-30 bg-dark-bg/90 backdrop-blur-md py-4">
          {navLinks.map(link => (
            <button
              key={link.target}
              onClick={() => scrollToSection(link.target)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === link.target 
                ? 'bg-white text-black' 
                : 'bg-dark-surface text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Professional Summary */}
        <div id="about" className="mb-16 lg:mb-20 max-w-4xl mx-auto text-center scroll-mt-40">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Professional Summary</h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light">
            Senior Merchandising Professional with 12+ years of experience across the Knit & Woven garments industry — specializing in buyer sourcing, costing, order execution, T&A management, product development, and production follow-up. Trusted by leading international buyers to deliver on-time shipments while protecting profit margin.
          </p>
        </div>

        {/* Education Section */}
        <div id="education" className="scroll-mt-40">
          <Education />
        </div>

        {/* Experience Timeline */}
        <div id="experience" className="scroll-mt-40">
          <Experience />
        </div>

        {/* Brands & Buyers */}
        <div id="buyers" className="scroll-mt-40">
          <Brands />
        </div>

        {/* Core Expertise Grid */}
        <div id="expertise" className="scroll-mt-40">
          <Expertise />
        </div>
      </section>
    </>
  );
}
