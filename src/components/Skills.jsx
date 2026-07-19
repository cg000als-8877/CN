import { motion } from 'framer-motion';
import { 
  MessagesSquare, 
  Calculator, 
  CalendarClock, 
  PackageSearch, 
  Layers, 
  Truck, 
  Database, 
  FileSpreadsheet 
} from 'lucide-react';

const skills = [
  { icon: MessagesSquare, label: "Buyer Communication & Negotiation" },
  { icon: Calculator, label: "Costing & Margin Analysis" },
  { icon: CalendarClock, label: "Order Execution & T&A Planning" },
  { icon: PackageSearch, label: "Product Development" },
  { icon: Layers, label: "Fabric & Trim Sourcing" },
  { icon: Truck, label: "Production Follow-up & Shipment" },
  { icon: Database, label: "ERP Systems" },
  { icon: FileSpreadsheet, label: "Advanced Microsoft Excel" },
];

export default function Skills() {
  return (
    <section id="expertise" className="py-32 bg-brand-surface clip-divider">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-left mb-16">
          <h2 className="text-[40px] font-heading text-white mb-6">Core Expertise</h2>
          <div className="w-16 h-1 bg-brand-accent" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="group bg-brand-navy p-8 rounded-none border border-transparent hover:-translate-y-[6px] hover:border-brand-accent hover:shadow-[0_0_20px_rgba(201,162,75,0.4)] transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-[#1a232e] rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-accent transition-colors duration-300">
                <skill.icon size={26} className="text-brand-teal group-hover:text-brand-navy transition-colors duration-300" />
              </div>
              <h3 className="text-gray-200 font-medium font-body leading-snug group-hover:text-white transition-colors duration-300">
                {skill.label}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
