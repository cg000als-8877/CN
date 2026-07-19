import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Sr. Merchandiser",
    company: "Byzid Apparels Ltd.",
    date: "May 2021 – Present",
    highlights: [
      "Handle multiple international buyers and manage full order cycle from development to shipment.",
      "Lead merchandising team; coordinate with production, QA & commercial teams.",
      "Prepare costing sheets and negotiate pricing to maintain profit margin.",
      "Ensure on-time shipment per approved T&A plan."
    ]
  },
  {
    role: "Merchandiser",
    company: "Maruko Trading Ltd.",
    date: "March 2018 – April 2021",
    highlights: [
      "Managed order execution, costing, and production follow-up.",
      "Coordinated with factories to ensure quality and timely shipment.",
      "Maintained T&A plan and monitored production status."
    ]
  },
  {
    role: "Assistant Merchandiser",
    company: "FabricarTex",
    date: "May 2016 – February 2018",
    highlights: [
      "Handled order follow-up and sample development.",
      "Ensured on-time shipment and buyer communication."
    ]
  },
  {
    role: "Trainee Merchandiser",
    company: "Ambia Apparels Ltd.",
    date: "February 2014 – April 2016",
    highlights: [
      "Assisted in sample development and materials follow-up.",
      "Coordinated with factory for in-house production updates."
    ]
  }
];

export default function Experience() {
  return (
    <section className="mb-16 lg:mb-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Experience</h2>
          <div className="w-16 h-1 bg-white/20 mx-auto" />
        </div>
        
        <div className="space-y-6">
          {experiences.map((exp, idx) => {
            // Extract the first word of the company for the giant watermark background
            const watermark = exp.company.split(' ')[0].toUpperCase();
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative overflow-hidden rounded-2xl bg-dark-surface/40 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-8 md:p-12 flex flex-col justify-center"
              >
                {/* Subtle hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                {/* Massive Watermark */}
                <div className="absolute -right-4 -bottom-4 md:right-10 md:top-1/2 md:-translate-y-1/2 text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent group-hover:from-white/20 transition-all duration-700 pointer-events-none select-none z-0">
                  {watermark}
                </div>
                
                {/* Content */}
                <div className="relative z-10 w-full md:w-4/5">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-4 group-hover:translate-x-2 transition-transform duration-500">
                    <h3 className="text-2xl md:text-3xl font-bold text-white">{exp.role}</h3>
                    <span className="text-sm font-medium tracking-widest text-white/40 uppercase">
                      {exp.date}
                    </span>
                  </div>
                  
                  <h4 className="text-lg text-white/70 mb-8 font-medium group-hover:translate-x-2 transition-transform duration-500 delay-75">
                    {exp.company}
                  </h4>
                  
                  <ul className="space-y-4 text-gray-400 font-light text-sm md:text-[15px] leading-relaxed group-hover:translate-x-2 transition-transform duration-500 delay-100">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-white/30 mt-1 mr-4 group-hover:text-white/70 transition-colors duration-500">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Decorative left accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/10 group-hover:bg-white/40 transition-colors duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
