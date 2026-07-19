import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const educationData = [
  {
    degree: "EMBA (Marketing)",
    institution: "Chittagong University",
    year: "2017"
  },
  {
    degree: "Master's Degree",
    institution: "National University",
    year: "2013"
  },
  {
    degree: "Bachelor's Honors",
    institution: "National University",
    year: "2012"
  }
];

export default function Education() {
  return (
    <section className="mb-16 lg:mb-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Education</h2>
          <div className="w-16 h-1 bg-white/20 mx-auto" />
        </div>
        
        <div className="space-y-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-dark-surface/40 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 flex flex-col md:flex-row items-start md:items-center justify-between p-8 md:p-10"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 z-10 relative">
                {/* Large Year Typography */}
                <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 group-hover:from-white/40 group-hover:to-white/10 transition-all duration-500">
                  {edu.year}
                </div>
                
                {/* Details */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-500">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-3 text-gray-400 font-medium group-hover:translate-x-2 transition-transform duration-500 delay-75">
                    <GraduationCap className="w-5 h-5 text-white/30" />
                    <span>{edu.institution}</span>
                  </div>
                </div>
              </div>
              
              {/* Decorative Accent */}
              <div className="hidden md:block absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform translate-x-full group-hover:translate-x-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
