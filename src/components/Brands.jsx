import { useState } from 'react';
import { motion } from 'framer-motion';

const brandsData = [
  { name: 'LIDL', domain: 'lidl.com', origin: 'Germany', desc: 'Discount supermarket chain' },
  { name: 'LEE', domain: 'lee.com', origin: 'USA', desc: 'Denim and casual wear' },
  { name: 'J.C. Penney', domain: 'jcpenney.com', origin: 'USA', desc: 'Mid-range department store' },
  { name: 'K-Mart', domain: 'kmart.com', origin: 'USA', desc: 'Big-box department store' },
  { name: 'Sears', domain: 'sears.com', origin: 'USA', desc: 'Department store retail' },
  { name: 'True Religion', domain: 'truereligion.com', origin: 'USA', desc: 'Premium denim clothing' },
  { name: 'PEPCO', domain: 'pepco.eu', origin: 'Poland', desc: 'Discount clothing & household' },
  { name: "Joe's", domain: 'joesjeans.com', origin: 'USA', desc: 'Premium denim brand' },
  { name: '7FAM', domain: '7forallmankind.com', origin: 'USA', desc: 'Premium denim brand' },
  { name: 'DKNY', domain: 'donnakaran.com', origin: 'USA', desc: 'Global fashion house' },
  { name: '5 Star Apparel', domain: '5starapparel.com', origin: 'USA', desc: 'Apparel manufacturing' },
  { name: 'Oxbow', domain: 'oxbowshop.com', origin: 'France', desc: 'Surf and lifestyle brand' },
  { name: 'Toshiba', domain: 'toshiba.com', origin: 'Japan', desc: 'Multinational electronics' },
  { name: 'Weatherproof', domain: 'weatherproofgarment.com', origin: 'USA', desc: 'Outerwear and activewear' },
  { name: 'Buffalo', domain: 'buffalojeans.com', origin: 'Canada', desc: 'Denim and fashion' },
  { name: 'Aeropostale', domain: 'aeropostale.com', origin: 'USA', desc: 'Casual apparel retailer' },
  { name: 'TJ Maxx', domain: 'tjmaxx.tjx.com', origin: 'USA', desc: 'Off-price department store' },
  { name: 'Whispering Smith', domain: 'whisperingsmith.com', origin: 'UK', desc: 'Clothing manufacturer' },
  { name: 'INC0', domain: 'macys.com', origin: 'USA', desc: 'Fashion and apparel' },
  { name: 'Samsung', domain: 'samsung.com', origin: 'South Korea', desc: 'Multinational electronics' },
  { name: 'Q4 Design', domain: 'q4designs.com', origin: 'USA', desc: 'Outerwear design' }
];

function BrandCard({ brand }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex-shrink-0 w-80 relative overflow-hidden rounded-3xl bg-dark-surface/30 backdrop-blur-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-8 flex flex-col group cursor-default h-[280px]">
      
      {/* Hover Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      {/* Giant Watermark Initial */}
      <div className="absolute -right-6 -bottom-10 text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent group-hover:from-white/15 transition-all duration-700 select-none z-0 pointer-events-none">
        {brand.name.charAt(0)}
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="h-16 w-auto max-w-[140px] flex items-center justify-start mb-6">
          {!imgError ? (
            <img 
              src={`https://logo.clearbit.com/${brand.domain}`} 
              alt={`${brand.name} logo`}
              className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 opacity-60 group-hover:opacity-100"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-2xl font-black text-white tracking-widest">{brand.name}</span>
          )}
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center gap-3 mb-3 group-hover:translate-x-2 transition-transform duration-500">
            <span className="w-6 h-[1px] bg-white/20 group-hover:bg-white/60 transition-colors duration-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-white/50 group-hover:text-white/90 transition-colors duration-500">{brand.origin}</span>
          </div>
          <h4 className="text-xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-500 delay-75">{brand.name}</h4>
          <p className="text-sm text-gray-400 font-light group-hover:translate-x-2 transition-transform duration-500 delay-100">{brand.desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function Brands() {
  return (
    <section className="py-16 lg:py-24 bg-dark-bg overflow-hidden relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Trusted by Leading Global Brands.</h2>
        <div className="w-16 h-1 bg-white/20 mx-auto" />
      </div>

      <div className="relative flex overflow-hidden">
        {/* Gradients for fading edges */}
        <div className="absolute top-0 left-0 bottom-0 w-48 bg-gradient-to-r from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-48 bg-gradient-to-l from-dark-bg to-transparent z-10 pointer-events-none" />
        
        {/* Single Row (w-80 = 320px + gap-8 = 32px => 352px * 21 = 7392px) */}
        <motion.div
          className="flex whitespace-nowrap gap-8 w-max hover:[animation-play-state:paused] py-4"
          animate={{ x: [0, -7392] }}
          transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
        >
          {[...brandsData, ...brandsData].map((brand, i) => (
            <BrandCard key={`${brand.name}-${i}`} brand={brand} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
