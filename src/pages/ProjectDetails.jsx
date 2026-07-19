import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Monitor, Box, Layers } from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();

  // In a real app, you'd fetch data based on the ID. Using hardcoded for demo.
  const project = {
    title: "Cyberpunk Alley",
    year: "2026",
    client: "Personal Project",
    role: "Modeling, Texturing, Lighting",
    heroImg: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=2000&auto=format&fit=crop",
    overview: "A detailed exploration of a neo-noir cyberpunk environment, focusing on atmospheric lighting, dense set dressing, and storytelling through environmental clues.",
    finalRenders: [
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?q=80&w=1200&auto=format&fit=crop"
    ],
    wipRenders: [
      { type: "Wireframe", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop" },
      { type: "Clay Render", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" },
    ]
  };

  return (
    <article className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[70vh] w-full">
        <img src={project.heroImg} alt={project.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />
        
        <Link to="/" className="absolute top-24 left-6 md:left-12 flex items-center gap-2 text-white/70 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Work
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 -mt-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{project.title}</h1>
          <div className="flex flex-wrap gap-8 text-sm text-gray-400 border-t border-b border-white/10 py-6">
            <div>
              <span className="block text-gray-600 mb-1 text-xs uppercase tracking-widest">Year</span>
              <span className="text-white font-medium">{project.year}</span>
            </div>
            <div>
              <span className="block text-gray-600 mb-1 text-xs uppercase tracking-widest">Client</span>
              <span className="text-white font-medium">{project.client}</span>
            </div>
            <div>
              <span className="block text-gray-600 mb-1 text-xs uppercase tracking-widest">Role</span>
              <span className="text-white font-medium">{project.role}</span>
            </div>
            <div>
              <span className="block text-gray-600 mb-1 text-xs uppercase tracking-widest">Software</span>
              <div className="flex gap-3 text-white">
                <Box size={20} />
                <Layers size={20} />
                <Monitor size={20} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Overview */}
        <div className="mb-24 md:w-2/3 text-lg text-gray-300 leading-relaxed">
          <h3 className="text-xl text-white font-medium mb-4">Project Overview</h3>
          <p>{project.overview}</p>
        </div>

        {/* Work in Progress */}
        <div className="mb-24">
          <h3 className="text-2xl text-white font-medium mb-8">Process & WIP</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {project.wipRenders.map((wip, i) => (
              <div key={i} className="bg-dark-surface p-4 rounded-xl">
                <img src={wip.img} alt={wip.type} className="w-full aspect-video object-cover rounded-lg mb-4 opacity-70 grayscale" />
                <p className="text-sm text-gray-400 font-medium tracking-wide uppercase">{wip.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final Renders Gallery */}
        <div className="mb-24">
          <h3 className="text-2xl text-white font-medium mb-8">Final Renders</h3>
          <div className="space-y-8">
            {project.finalRenders.map((img, i) => (
              <img key={i} src={img} alt={`Final render ${i+1}`} className="w-full rounded-xl" />
            ))}
          </div>
        </div>

      </div>
    </article>
  );
}
