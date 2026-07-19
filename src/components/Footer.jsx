import { Mail, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-40 border-t border-white/5 overflow-hidden">
      {/* Massive Background Watermark */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] md:text-[200px] lg:text-[250px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/5 to-transparent select-none pointer-events-none whitespace-nowrap z-0">
        LET'S CONNECT
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          
          {/* Left Side: CTA */}
          <div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight leading-tight">
              Ready to <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
                optimize
              </span> your <br/> supply chain?
            </h2>
            <a href="mailto:knitwoven89@gmail.com" className="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/10 text-blue-400 rounded-full text-sm font-semibold tracking-wide border border-blue-500/20 backdrop-blur-sm hover:bg-blue-500/20 hover:scale-105 transition-all duration-300 cursor-pointer">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
              Let's start a conversation
            </a>
          </div>
          
          {/* Right Side: Contact List */}
          <div className="flex flex-col gap-4">
            
            {/* Email Card */}
            <a href="mailto:knitwoven89@gmail.com" className="group relative overflow-hidden rounded-3xl bg-dark-surface/40 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-6 md:p-8 flex items-center justify-between">
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 group-hover:-rotate-3 transition-all duration-500 border border-white/5">
                  <Mail className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 tracking-widest uppercase mb-1">Email</p>
                  <p className="text-lg md:text-xl font-bold text-white group-hover:translate-x-1 transition-transform duration-500">knitwoven89@gmail.com</p>
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
            </a>

            {/* WhatsApp Card */}
            <a href="https://wa.me/8801813785662" target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-3xl bg-dark-surface/40 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-6 md:p-8 flex items-center justify-between">
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 group-hover:-rotate-3 transition-all duration-500 border border-white/5">
                  <Phone className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 tracking-widest uppercase mb-1">WhatsApp</p>
                  <p className="text-lg md:text-xl font-bold text-white group-hover:translate-x-1 transition-transform duration-500">+88 01813785662</p>
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
            </a>

            {/* WeChat Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-dark-surface/40 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-6 md:p-8 flex items-center justify-between cursor-default">
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/10 group-hover:-rotate-3 transition-all duration-500 border border-white/5">
                  <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 tracking-widest uppercase mb-1">WeChat</p>
                  <p className="text-lg md:text-xl font-bold text-white group-hover:translate-x-1 transition-transform duration-500">ChiranjibN</p>
                </div>
              </div>
            </div>

          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-sm flex flex-col md:flex-row items-center justify-between text-gray-600 font-medium">
          <p>&copy; {new Date().getFullYear()} Chiranjib Nandi. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <span>Build with</span>
            <span className="text-white/50 tracking-widest font-bold">DQr9</span>
          </div>
        </div>
      </div>
      
      {/* Bottom glowing gradient edge */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500/0 via-blue-500/30 to-blue-500/0" />
    </footer>
  );
}
