import { motion } from 'framer-motion';
import { Cpu, HardDrive, Monitor, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 max-w-5xl mx-auto px-6 md:px-12">
      <div className="grid md:grid-cols-[1fr_2fr] gap-16 mb-24">
        
        {/* Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-[3/4] bg-dark-surface rounded-2xl overflow-hidden relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=800&auto=format&fit=crop" 
            alt="Artist Photo" 
            className="w-full h-full object-cover grayscale opacity-80"
          />
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Hello, I'm Alex.</h1>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              I am a 3D artist and animator with over 8 years of experience crafting immersive environments, stylized characters, and high-fidelity product visualizations. 
            </p>
            <p>
              My process is driven by storytelling. Whether it's a bustling cyberpunk alleyway or a clean, minimalist product hero shot, I believe every render should evoke an emotion and tell a narrative through lighting, texture, and composition.
            </p>
          </div>
          <div className="mt-10 flex gap-4">
            <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">Available for Freelance</span>
            <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">Open to Collabs</span>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Software */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl text-white font-bold mb-8">Software Proficiency</h3>
          <div className="space-y-6">
            {[
              { name: 'Blender', level: '95%' },
              { name: 'Cinema 4D', level: '85%' },
              { name: 'ZBrush', level: '80%' },
              { name: 'Substance Painter', level: '90%' },
              { name: 'Unreal Engine 5', level: '70%' },
            ].map((sw) => (
              <div key={sw.name}>
                <div className="flex justify-between text-sm mb-2 text-gray-300">
                  <span>{sw.name}</span>
                </div>
                <div className="h-1.5 w-full bg-dark-surface rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: sw.level }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hardware Specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl text-white font-bold mb-8">Hardware Specs</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-dark-surface p-6 rounded-xl border border-white/5">
              <Cpu className="text-gray-500 mb-4" />
              <h4 className="text-white font-medium mb-1">CPU</h4>
              <p className="text-sm text-gray-500">AMD Ryzen 9 7950X</p>
            </div>
            <div className="bg-dark-surface p-6 rounded-xl border border-white/5">
              <Zap className="text-gray-500 mb-4" />
              <h4 className="text-white font-medium mb-1">GPU</h4>
              <p className="text-sm text-gray-500">2x NVIDIA RTX 4090</p>
            </div>
            <div className="bg-dark-surface p-6 rounded-xl border border-white/5">
              <HardDrive className="text-gray-500 mb-4" />
              <h4 className="text-white font-medium mb-1">RAM</h4>
              <p className="text-sm text-gray-500">128GB DDR5</p>
            </div>
            <div className="bg-dark-surface p-6 rounded-xl border border-white/5">
              <Monitor className="text-gray-500 mb-4" />
              <h4 className="text-white font-medium mb-1">Displays</h4>
              <p className="text-sm text-gray-500">Dual ProArt 32"</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
