import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Calculator, 
  CalendarCheck, 
  Lightbulb, 
  Scissors, 
  Truck, 
  Database, 
  FileSpreadsheet 
} from 'lucide-react';

const skills = [
  { 
    name: "Buyer Communication", 
    desc: "Serving as the primary liaison between global buyers and factory management, ensuring transparent communication and securing favorable terms.",
    icon: Users 
  },
  { 
    name: "Costing & Margin Analysis", 
    desc: "Preparing highly accurate cost sheets and negotiating with suppliers to optimize FOB prices and protect company profit margins.",
    icon: Calculator 
  },
  { 
    name: "Order Execution & T&A", 
    desc: "Developing strict Time & Action calendars to streamline the entire production lifecycle from initial sampling to final dispatch.",
    icon: CalendarCheck 
  },
  { 
    name: "Product Development", 
    desc: "Guiding the R&D process for knit and woven garments, transforming buyer tech packs into production-ready commercial samples.",
    icon: Lightbulb 
  },
  { 
    name: "Fabric & Trim Sourcing", 
    desc: "Identifying and evaluating reliable suppliers globally to procure high-quality raw materials that meet strict buyer compliance.",
    icon: Scissors 
  },
  { 
    name: "Production & Shipment", 
    desc: "Monitoring daily factory output and coordinating with QA and commercial teams to guarantee 100% on-time, defect-free delivery.",
    icon: Truck 
  },
  { 
    name: "ERP Systems", 
    desc: "Utilizing enterprise resource planning software to track inventory, manage purchase orders, and monitor real-time production status.",
    icon: Database 
  },
  { 
    name: "Advanced Excel", 
    desc: "Creating complex pivot tables, VLOOKUPs, and automated tracking sheets to manage massive datasets and generate management reports.",
    icon: FileSpreadsheet 
  },
];

export default function Expertise() {
  return (
    <section className="py-16 lg:py-24 bg-dark-bg relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Core Expertise</h2>
          <div className="w-16 h-1 bg-white/20 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skills.map((skill, idx) => {
            const Icon = skill.icon;
            const numberString = (idx + 1).toString().padStart(2, '0');

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-dark-surface/40 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-8 md:p-10 flex flex-col h-full"
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                {/* Giant Watermark Number */}
                <div className="absolute -right-4 -bottom-8 text-[100px] md:text-[140px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent group-hover:from-white/20 transition-all duration-700 select-none z-0 pointer-events-none">
                  {numberString}
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white/10 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 border border-white/5">
                    <Icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-500">
                    {skill.name}
                  </h3>
                  
                  <p className="text-sm md:text-base text-gray-400 leading-relaxed font-light group-hover:translate-x-2 transition-transform duration-500 delay-75 mt-auto">
                    {skill.desc}
                  </p>
                </div>
                
                {/* Accent top line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -translate-y-full group-hover:translate-y-0" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
